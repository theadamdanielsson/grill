import { test } from "node:test";
import assert from "node:assert/strict";
import { CLAUDE_MODELS, claudeModelChoice, claudeModelName, claudeModelsFrom } from "../src/selection";
import { readSettings } from "../src/settings";
import { runToolChat, type VaultPort } from "../src/vaulttools";
import { streamText, toolStreamCall, type StreamCall, type ToolMsg } from "../src/stream";

const p = { system: "S", cacheable: "NOTE", rest: "ASK", maxTokens: 100 };
const tools = [{ name: "read_note", description: "Read.", input: { type: "object" } }];
const sse = (events: unknown[]): typeof fetch =>
	(async () => new Response(events.map((e) => `data: ${JSON.stringify(e)}\n\n`).join(""), { headers: { "content-type": "text/event-stream" } })) as unknown as typeof fetch;
const ask = (call: StreamCall, events: unknown[]) => streamText(call, { onText: () => undefined, idleMs: 5000, fetch: sse(events) });

test("the picker lists what Claude Code lists, by the model itself", () => {
	const models = claudeModelsFrom([
		{ value: "default", resolvedModel: "claude-opus-7", displayName: "Default (recommended)" },
		{ value: "opus", resolvedModel: "claude-opus-7", displayName: "Opus 7" },
		{ value: "claude-opus-5-6", resolvedModel: "claude-opus-5-6", displayName: "Opus 5.6", overflow: true },
	]);
	assert.deepEqual(models, [CLAUDE_MODELS[0], { id: "claude-opus-7", name: "Claude Opus 7" }, { id: "claude-opus-5-6", name: "Claude Opus 5.6", earlier: true }]);
});

test("a chosen model the list lacks is shown under its own name, not as the default", () => {
	const { models, now } = claudeModelChoice(CLAUDE_MODELS, "claude-sonnet-7-1");
	assert.equal(now.name, "Claude Sonnet 7.1");
	assert.equal(models[1], now);
	assert.equal(claudeModelChoice(CLAUDE_MODELS, "").now.id, "");
	assert.equal(claudeModelChoice(CLAUDE_MODELS, "claude-haiku-4-5-20251001").now.name, "Claude Haiku 4.5");
	assert.equal(claudeModelName("something-else"), "something-else");
});

test("a model this Grill has never heard of is kept in the settings", () => {
	assert.equal(readSettings({ claudeModel: "claude-opus-7" }).claudeModel, "claude-opus-7");
	assert.equal(readSettings({ claudeModel: "opus" }).claudeModel, "claude-opus-5-6");
	assert.equal(readSettings({ claudeModel: "--dangerous flag" }).claudeModel, "");
});

test("Claude's step goes back whole and in order, its thinking included", async () => {
	const cfg = { provider: "anthropic" as const, apiKey: "k", model: "claude-sonnet-5-6" };
	const got = await ask(toolStreamCall(cfg, p, [], tools)!, [
		{ type: "content_block_start", index: 0, content_block: { type: "thinking", thinking: "", signature: "" } },
		{ type: "content_block_delta", index: 0, delta: { type: "thinking_delta", thinking: "hm" } },
		{ type: "content_block_delta", index: 0, delta: { type: "signature_delta", signature: "SIG" } },
		{ type: "content_block_start", index: 1, content_block: { type: "redacted_thinking", data: "XX" } },
		{ type: "content_block_start", index: 2, content_block: { type: "text", text: "" } },
		{ type: "content_block_start", index: 3, content_block: { type: "text", text: "" } },
		{ type: "content_block_delta", index: 3, delta: { type: "text_delta", text: "Looking." } },
		{ type: "content_block_start", index: 4, content_block: { type: "tool_use", id: "t1", name: "read_note", input: {} } },
		{ type: "content_block_delta", index: 4, delta: { type: "input_json_delta", partial_json: '{"path":' } },
		{ type: "content_block_delta", index: 4, delta: { type: "input_json_delta", partial_json: '"A.md"}' } },
	]);
	const own = [
		{ type: "thinking", thinking: "hm", signature: "SIG" },
		{ type: "redacted_thinking", data: "XX" },
		{ type: "text", text: "Looking." },
		{ type: "tool_use", id: "t1", name: "read_note", input: { path: "A.md" } },
	];
	assert.deepEqual(got.own, own);
	const next = toolStreamCall(cfg, p, [{ role: "assistant", ...got }, { role: "tool", results: [{ id: "t1", content: "x" }] }], tools)!;
	assert.deepEqual((next.body.messages as Array<{ content: unknown }>)[1].content, own);
});

test("DeepSeek is given its reasoning back, and no one else is sent the field", async () => {
	const events = [
		{ choices: [{ delta: { reasoning_content: "let me " } }] },
		{ choices: [{ delta: { reasoning_content: "look" } }] },
		{ choices: [{ delta: { tool_calls: [{ index: 0, id: "c1", function: { name: "read_note", arguments: "{}" } }] } }] },
	];
	for (const [provider, model, want] of [["deepseek", "deepseek-flash", "let me look"], ["openai", "gpt-5", undefined]] as const) {
		const cfg = { provider, apiKey: "k", model };
		const got = await ask(toolStreamCall(cfg, p, [], tools)!, events);
		const next = toolStreamCall(cfg, p, [{ role: "assistant", ...got }], tools)!;
		assert.equal((next.body.messages as Array<{ reasoning_content?: string }>)[2].reasoning_content, want);
	}
});

test("GPT-6 uses tools through the Responses API, and gets its items back", async () => {
	const cfg = { provider: "openai" as const, apiKey: "k", model: "gpt-6.1-terra" };
	const call = toolStreamCall(cfg, { ...p, images: [{ mediaType: "image/png", dataBase64: "AAAA", path: "a.png" }] }, [], tools)!;
	assert.match(call.url, /\/v1\/responses$/);
	assert.equal(call.body.store, false);
	assert.deepEqual(call.body.tools, [{ type: "function", name: "read_note", description: "Read.", parameters: { type: "object" }, strict: false }]);
	assert.equal((call.body.input as Array<{ content: Array<{ type: string }> }>)[0].content[1].type, "input_image");
	const reasoning = { type: "reasoning", id: "rs", encrypted_content: "E", summary: [] };
	const fn = { type: "function_call", id: "fc", call_id: "c1", name: "read_note", arguments: '{"path":"A.md"}' };
	const got = await ask(call, [
		{ type: "response.output_item.done", output_index: 0, item: reasoning },
		{ type: "response.output_item.added", output_index: 1, item: { type: "message" } },
		{ type: "response.output_text.delta", output_index: 1, delta: "Look" },
		{ type: "response.output_text.delta", output_index: 1, delta: "ing." },
		{ type: "response.output_item.added", output_index: 2, item: { ...fn, arguments: "" } },
		{ type: "response.function_call_arguments.delta", output_index: 2, delta: '{"path":"A.md"}' },
		{ type: "response.output_item.done", output_index: 2, item: fn },
		{ type: "response.completed", response: { object: "response", status: "completed", output: [reasoning, fn] } },
	]);
	assert.equal(got.text, "Looking.");
	assert.deepEqual(got.calls, [{ id: "c1", name: "read_note", input: { path: "A.md" } }]);
	assert.deepEqual(got.own, [reasoning, fn]);
	const next = toolStreamCall(cfg, p, [{ role: "assistant", ...got }, { role: "tool", results: [{ id: "c1", content: "hello" }] }], tools)!;
	assert.deepEqual((next.body.input as unknown[]).slice(1), [reasoning, fn, { type: "function_call_output", call_id: "c1", output: "hello" }]);
});

test("a call cut off part way is still in what goes back, so its answer has a place", async () => {
	const got = await ask(toolStreamCall({ provider: "openai", apiKey: "k", model: "gpt-6.2-sol" }, p, [], tools)!, [
		{ type: "response.output_item.done", output_index: 0, item: { type: "reasoning", encrypted_content: "E" } },
		{ type: "response.output_item.added", output_index: 1, item: { type: "function_call", call_id: "c1", name: "read_note" } },
		{ type: "response.function_call_arguments.delta", output_index: 1, delta: '{"path":"A' },
		{ type: "response.incomplete", response: { object: "response", status: "incomplete", incomplete_details: { reason: "max_output_tokens" } } },
	]);
	assert.equal(got.truncated, true);
	assert.equal((got.own as Array<{ call_id: string }>)[1].call_id, "c1");
	JSON.parse((got.own as Array<{ arguments: string }>)[1].arguments);
	await assert.rejects(ask(toolStreamCall({ provider: "openai", apiKey: "k", model: "gpt-6.2-sol" }, p, [], tools)!, [
		{ type: "response.output_text.delta", output_index: 0, delta: "Half" },
		{ type: "response.failed", response: { object: "response", status: "failed", error: { message: "Server broke" } } },
	]), /Server broke/);
});

test("a turn hands each step back as the provider sent it", async () => {
	const own = [{ type: "thinking", thinking: "", signature: "S" }];
	let sent: ToolMsg[] = [];
	let n = 0;
	await runToolChat({
		step: async (steps) => {
			sent = [...steps];
			return n++ ? { text: "Done.", truncated: false, calls: [] } : { text: "", truncated: false, calls: [{ id: "t", name: "nothing", input: {} }], own };
		},
		port: {} as VaultPort,
		level: "safe",
		onEvent: () => undefined,
		ask: async () => "deny",
	});
	assert.equal((sent[0] as { own?: unknown }).own, own);
});
