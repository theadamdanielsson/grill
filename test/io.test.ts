import { test } from "node:test";
import assert from "node:assert/strict";
import { net } from "./obsidian-stub";
import { listModels, testModel } from "../src/llm";
import { providerRetry } from "../src/transport";
import { GrillStore, type LoadProblem } from "../src/store";
import { llmCfg } from "./fixtures";

// ---------------------------------------------------------------- model calls

const anthropic = llmCfg();

test("a truncated response is retried once with double the token budget", async () => {
	const budgets: number[] = [];
	net.handler = async (req) => {
		const body = JSON.parse(req.body ?? "{}");
		budgets.push(body.max_tokens);
		const json =
			budgets.length === 1
				? { stop_reason: "max_tokens", content: [{ type: "text", text: '{"o' }] }
				: { stop_reason: "end_turn", content: [{ type: "text", text: '{"ok":true}' }] };
		return { status: 200, json, text: JSON.stringify(json) };
	};
	assert.equal(await testModel(anthropic), null);
	assert.deepEqual(budgets, [600, 1200]);
});

test("a response still truncated after the retry says so plainly", async () => {
	net.handler = async () => {
		const json = { stop_reason: "max_tokens", content: [] };
		return { status: 200, json, text: "{}" };
	};
	assert.match((await testModel(anthropic)) ?? "", /ran out of room/);
});

test("Sonnet 5.5 requests carry an effort level; Haiku 4.5 requests don't", async () => {
	const seen: Array<Record<string, unknown>> = [];
	net.handler = async (req) => {
		seen.push(JSON.parse(req.body ?? "{}").output_config);
		const json = { stop_reason: "end_turn", content: [{ type: "text", text: '{"ok":true}' }] };
		return { status: 200, json, text: "" };
	};
	await testModel(anthropic);
	await testModel({ ...anthropic, model: "claude-haiku-4-5" });
	assert.equal(seen[0].effort, "medium");
	assert.equal(seen[1].effort, undefined);
});

test("OpenAI-style finish_reason length counts as truncation", async () => {
	let calls = 0;
	net.handler = async () => {
		calls++;
		const json =
			calls === 1
				? { choices: [{ message: { content: '{"o' }, finish_reason: "length" }] }
				: { choices: [{ message: { content: '{"ok":true}' }, finish_reason: "stop" }] };
		return { status: 200, json, text: "" };
	};
	assert.equal(await testModel({ provider: "deepseek", apiKey: "k", model: "deepseek-flash" }), null);
	assert.equal(calls, 2);
});

// A busy provider is waited out; a refusal is said plainly and not asked again.

const ok = { stop_reason: "end_turn", content: [{ type: "text", text: '{"ok":true}' }] };
const answer = (status: number, json: unknown, headers?: Record<string, string>) => ({ status, json, text: JSON.stringify(json), headers }) as never;

test("a rate limit or a brief server error is asked again, twice at most", async () => {
	providerRetry.ms = [1, 1];
	let calls = 0;
	net.handler = async () => (++calls < 3 ? answer(calls === 1 ? 429 : 503, { error: { message: "slow down" } }) : answer(200, ok));
	assert.equal(await testModel(anthropic), null, "the student never sees the wait");
	assert.equal(calls, 3);

	calls = 0;
	net.handler = async () => (++calls, answer(529, { error: { message: "Overloaded" } }));
	assert.match((await testModel(anthropic)) ?? "", /^Anthropic is having trouble right now \(529\)\. Try again in a moment\.$/);
	assert.equal(calls, 3, "the first try and two more");
});

test("a provider that names its own wait gets it, unless the wait is too long to sit through", async () => {
	providerRetry.ms = [60_000, 60_000];
	let calls = 0;
	net.handler = async () => (++calls === 1 ? answer(429, {}, { "Retry-After": "0" }) : answer(200, ok));
	assert.equal(await testModel(anthropic), null, "its own zero-second wait was used, not the default");
	assert.equal(calls, 2);

	calls = 0;
	net.handler = async () => (++calls, answer(429, { error: { message: "You exceeded your current quota." } }, { "retry-after": "3600" }));
	const said = (await testModel({ provider: "openai", apiKey: "k", model: "gpt-5.5-mini" })) ?? "";
	assert.equal(calls, 1, "an hour is not waited out");
	assert.match(said, /^OpenAI is rate-limiting this key, or its quota is used up\. Wait a minute and try again\. OpenAI said: "You exceeded your current quota\."$/);
	providerRetry.ms = [1, 1];
});

test("a refusal is said in plain words and is not retried", async () => {
	let calls = 0;
	const reply = (status: number, json: unknown) => {
		calls = 0;
		net.handler = async () => (++calls, answer(status, json));
	};
	reply(401, { error: { message: "invalid x-api-key" } });
	assert.equal(await testModel(anthropic), "Anthropic rejected the API key. Check it in Grill's settings.");
	assert.equal(calls, 1);

	reply(404, { error: { message: "model: claude-nope" } });
	assert.equal(await testModel({ ...anthropic, model: "claude-nope" }), "Anthropic has no model called 'claude-nope'. Pick another in Grill's settings.");
	assert.equal(calls, 1);

	// Some endpoints send the error as a bare sentence.
	reply(400, { error: "the model is still loading" });
	assert.equal(await testModel({ provider: "custom", apiKey: "", model: "local-model", baseUrl: "http://localhost:1234/v1" }), 'Your endpoint answered with an error (400). Your endpoint said: "the model is still loading"');

	reply(400, { error: { message: "max_tokens: too large" } });
	assert.equal(await testModel(anthropic), 'Anthropic answered with an error (400). Anthropic said: "max_tokens: too large"');
	assert.equal(calls, 1);
});

test("a server that can't be reached is named, with what to check", async () => {
	net.handler = async () => {
		throw new Error("net::ERR_CONNECTION_REFUSED");
	};
	assert.equal(
		await testModel({ provider: "custom", apiKey: "", model: "local-model", baseUrl: "http://localhost:1234/v1" }),
		"Couldn't reach your endpoint at http://localhost:1234. Check the base URL and that it's running.",
	);
	assert.equal(await testModel(anthropic), "Couldn't reach Anthropic. Check your connection and try again.");
});

test("a model list that can't be fetched says why instead of coming back empty", async () => {
	net.handler = async () => answer(200, { data: [{ id: "deepseek-flash" }, { id: "deepseek-pro" }] });
	assert.deepEqual(await listModels("deepseek", "k"), { models: ["deepseek-flash", "deepseek-pro"] });

	net.handler = async () => answer(401, { error: { message: "Incorrect API key provided" } });
	assert.deepEqual(await listModels("openai", "wrong"), { models: [], problem: "OpenAI rejected the API key. Check it in Grill's settings." });

	net.handler = async () => {
		throw new Error("net::ERR_CONNECTION_REFUSED");
	};
	assert.deepEqual(await listModels("custom", "", "http://localhost:1234/v1"), {
		models: [],
		problem: "Couldn't reach your endpoint at http://localhost:1234. Check the base URL and that it's running.",
	});
});

// ---------------------------------------------------------------- store

/** In-memory vault adapter. `rename` refuses an existing destination, like Obsidian's. */
function fakeAdapter() {
	const files = new Map<string, string>();
	const fail = { read: new Set<string>(), write: new Set<string>() };
	const adapter = {
		files,
		fail,
		async exists(p: string) {
			return files.has(p);
		},
		async read(p: string) {
			if (fail.read.has(p)) throw new Error("locked");
			const v = files.get(p);
			if (v === undefined) throw new Error("ENOENT");
			return v;
		},
		async write(p: string, d: string) {
			if (fail.write.has(p)) throw new Error("disk full");
			files.set(p, d);
		},
		async rename(a: string, b: string) {
			if (files.has(b)) throw new Error("Destination file already exists!");
			files.set(b, files.get(a)!);
			files.delete(a);
		},
		async remove(p: string) {
			files.delete(p);
		},
	};
	return adapter;
}

function storeWith(adapter: ReturnType<typeof fakeAdapter>) {
	const app = { vault: { adapter, createFolder: async () => undefined } };
	return new GrillStore(app as never, () => "Grill");
}

test("saves replace an existing file and leave no .tmp behind", async () => {
	const a = fakeAdapter();
	const store = storeWith(a);
	await store.saveConcepts({ x: 1 } as never);
	await store.saveConcepts({ x: 2 } as never);
	assert.deepEqual(JSON.parse(a.files.get("Grill/concepts.json")!), { x: 2 });
	assert.equal(a.files.has("Grill/concepts.json.tmp"), false);
});

test("an unreadable store is never overwritten with empty data", async () => {
	const a = fakeAdapter();
	a.files.set("Grill/mastery.json", JSON.stringify({ Krebs: { correct: 40 } }));
	a.fail.read.add("Grill/mastery.json");
	const store = storeWith(a);
	const problems: LoadProblem[] = [];
	store.onProblem = (p) => problems.push(p);
	assert.deepEqual(await store.loadMastery(), {});
	await assert.rejects(store.saveMastery({} as never), /won't save over it/);
	assert.deepEqual(JSON.parse(a.files.get("Grill/mastery.json")!), { Krebs: { correct: 40 } });
	assert.deepEqual(problems.map((p) => [p.kind, p.name]), [["unreadable", "mastery.json"]]);
});

test("a corrupt store is kept beside itself and reported, and saves to one file land in order", async () => {
	const a = fakeAdapter();
	a.files.set("Grill/concepts.json", "{ not json");
	const store = storeWith(a);
	const problems: LoadProblem[] = [];
	store.onProblem = (p) => problems.push(p);
	assert.deepEqual(await store.loadConcepts(), {});
	assert.deepEqual(problems.map((p) => [p.kind, p.why]), [["reset", "corrupted JSON"]]);
	assert.ok([...a.files.keys()].some((k) => k.startsWith("Grill/concepts.json.corrupt-")));
	await Promise.all([1, 2, 3].map((n) => store.saveConcepts({ n } as never)));
	assert.deepEqual(JSON.parse(a.files.get("Grill/concepts.json")!), { n: 3 });
});

test("a save that can't be written anywhere throws, so the caller stays dirty", async () => {
	const a = fakeAdapter();
	a.fail.write.add("Grill/concepts.json");
	a.fail.write.add("Grill/concepts.json.tmp");
	await assert.rejects(storeWith(a).saveConcepts({} as never), /disk full/);
});

test("a cache that can't be written never throws", async () => {
	const a = fakeAdapter();
	a.fail.write.add("Grill/pdf-cache.json");
	a.fail.write.add("Grill/pdf-cache.json.tmp");
	await storeWith(a).savePdfCache({});
});

test("a record file of the wrong shape is reset with a copy kept; one bad entry costs only that entry", async () => {
	const a = fakeAdapter();
	a.files.set("Grill/concepts.json", JSON.stringify([{ note: "N" }]));
	a.files.set("Grill/questions.json", JSON.stringify({ "N::a": [{ question: "q" }], "N::b": "oops" }));
	const store = storeWith(a);
	const problems: LoadProblem[] = [];
	store.onProblem = (p) => problems.push(p);
	const warn = console.warn;
	console.warn = () => undefined;
	try {
		assert.deepEqual(await store.loadConcepts(), {});
		assert.deepEqual(Object.keys(await store.loadQuestionBank()), ["N::a"]);
	} finally {
		console.warn = warn;
	}
	assert.deepEqual(problems.map((p) => [p.name, p.why]), [["concepts.json", "it holds a list, not entries"]]);
	assert.ok([...a.files.keys()].some((k) => k.startsWith("Grill/concepts.json.corrupt-")));
});
