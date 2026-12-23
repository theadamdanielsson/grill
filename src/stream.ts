/**
 * A reply read as it is written, for Chat.
 *
 * Everything else Grill asks a model for is one JSON object, fetched whole. A Chat reply
 * is prose, and prose that appears as it is written is read sooner than prose that
 * arrives all at once after a wait. This asks for plain text with streaming on and
 * hands back what has been heard so far each time more arrives.
 *
 * It uses `fetch`, the only request Obsidian offers that can be read in pieces. Where a
 * stream can't be opened at all (a server that refuses a request made from Obsidian's
 * pane, a provider that is down), it throws `StreamUnavailable` before anything has been
 * written, and the caller asks the old way instead.
 */
import { anthropicAuth, API_BASE, capabilities, CUT_OFF, geminiRoom, geminiTakesLevel, isOpenAIReasoning, ollamaUrl, openAIToolsByResponses, readsImages, type LLMConfig } from "./providers";
import type { ImageInput } from "./images";
import { cloud } from "./cloud";

/** "responses" is OpenAI's Responses API, used where a chat has tools. */
export type StreamKind = "anthropic" | "chat" | "responses" | "gemini" | "ollama";

export interface StreamCall {
	kind: StreamKind;
	url: string;
	headers: Record<string, string>;
	body: Record<string, unknown>;
}

export interface StreamPrompt {
	system: string;
	/** What is the same from one message to the next; Anthropic is told to cache it. */
	cacheable: string;
	rest: string;
	maxTokens: number;
	/** Pictures the user put in the chat, for a model that reads them. */
	images?: ImageInput[];
}

export interface StreamOptions {
	/** Let the model search the web with the provider's own search, where it has one
	 * (see capabilities). */
	webSearch?: boolean;
}

/** Nothing was written and nothing can be: ask without streaming. */
export class StreamUnavailable extends Error {
	constructor(why: string, cause?: unknown) {
		super(why, cause === undefined ? undefined : { cause });
		this.name = "StreamUnavailable";
	}
}

/** The request that streams a reply from this provider, or null when it can't be asked
 * for one this way. */
export function streamCall(cfg: LLMConfig, p: StreamPrompt, o: StreamOptions = {}): StreamCall | null {
	// An agent program gives its answer whole (see agentjson.ts).
	if (cfg.agent) return null;
	const flat = p.cacheable ? `${p.cacheable}\n\n${p.rest}` : p.rest;
	const images = readsImages(cfg) ? (p.images ?? []) : [];
	const dataUrl = (i: ImageInput): string => `data:${i.mediaType};base64,${i.dataBase64}`;
	// The chat shape with pictures: the text in its blocks, then each picture.
	const withImages = (texts: string[]): unknown[] => [...texts.map((text) => ({ type: "text", text })), ...images.map((i) => ({ type: "image_url", image_url: { url: dataUrl(i) } }))];
	const messages: Array<{ role: string; content: unknown }> = [
		{ role: "system", content: p.system },
		{ role: "user", content: images.length && (cfg.provider === "openai" || cfg.provider === "deepseek" || cfg.provider === "custom") ? withImages([flat]) : flat },
	];
	const json = { "content-type": "application/json" };
	switch (cfg.provider) {
		case "anthropic": {
			const content: unknown[] = [];
			if (p.cacheable) content.push({ type: "text", text: p.cacheable, cache_control: { type: "ephemeral" } });
			for (const i of images) content.push({ type: "image", source: { type: "base64", media_type: i.mediaType, data: i.dataBase64 } });
			content.push({ type: "text", text: p.rest });
			return {
				kind: "anthropic",
				url: `${API_BASE.anthropic}/messages`,
				headers: {
					...json,
					...anthropicAuth(cfg.apiKey),
					// The key is the user's own and stays on their machine; this is how
					// Anthropic is told a request from a browser-like pane is meant.
					"anthropic-dangerous-direct-browser-access": "true",
				},
				body: {
					model: cfg.model,
					max_tokens: p.maxTokens,
					stream: true,
					system: [{ type: "text", text: p.system, cache_control: { type: "ephemeral" } }],
					messages: [{ role: "user", content }],
					...(capabilities(cfg).effort ? { output_config: { effort: "medium" } } : {}),
				},
			};
		}
		case "openai": {
			const body: Record<string, unknown> = { model: cfg.model, max_completion_tokens: p.maxTokens, stream: true, messages };
			if (isOpenAIReasoning(cfg.model)) body.reasoning_effort = "medium";
			return { kind: "chat", url: `${API_BASE.openai}/chat/completions`, headers: { ...json, authorization: `Bearer ${cfg.apiKey}` }, body };
		}
		case "deepseek":
			return {
				kind: "chat",
				url: `${API_BASE.deepseek}/chat/completions`,
				headers: { ...json, authorization: `Bearer ${cfg.apiKey}` },
				body: { model: cfg.model, max_tokens: p.maxTokens, stream: true, messages },
			};
		case "custom":
			if (!cfg.baseUrl) return null;
			return {
				kind: "chat",
				url: `${cfg.baseUrl.replace(/\/$/, "")}/chat/completions`,
				headers: { ...json, authorization: `Bearer ${cfg.apiKey}` },
				body: { model: cfg.model, max_tokens: p.maxTokens, stream: true, messages },
			};
		case "grillcloud":
			// Asked this way only once its server has said it streams; the old way until then.
			if (!capabilities(cfg).streams) return null;
			return {
				kind: "chat",
				url: `${cloud.url.replace(/\/$/, "")}/chat/completions`,
				headers: { ...json, authorization: `Bearer ${cfg.apiKey}` },
				// The part that repeats from one message to the next goes as its own block,
				// so the server can mark it for the provider's cache.
				body: {
					model: cfg.model,
					max_tokens: p.maxTokens,
					stream: true,
					messages:
						p.cacheable || images.length
							? [
									{ role: "system", content: p.system },
									{ role: "user", content: withImages(p.cacheable ? [p.cacheable, p.rest] : [p.rest]) },
								]
							: messages,
				},
			};
		case "gemini":
			return {
				kind: "gemini",
				url: `${API_BASE.gemini}/models/${cfg.model}:streamGenerateContent?alt=sse`,
				headers: { ...json, "x-goog-api-key": cfg.apiKey },
				body: {
					systemInstruction: { parts: [{ text: p.system }] },
					contents: [{ role: "user", parts: [{ text: flat }, ...images.map((i) => ({ inlineData: { mimeType: i.mediaType, data: i.dataBase64 } }))] }],
					generationConfig: { maxOutputTokens: geminiRoom(cfg.model, p.maxTokens), ...(geminiTakesLevel(cfg.model) ? { thinkingConfig: { thinkingLevel: "MEDIUM" } } : {}) },
				},
			};
		case "ollama":
			return {
				kind: "ollama",
				url: `${ollamaUrl(cfg.baseUrl)}/api/chat`,
				headers: json,
				body: {
					model: cfg.model,
					stream: true,
					think: false,
					messages: images.length ? [messages[0], { role: "user", content: flat, images: images.map((i) => i.dataBase64) }] : messages,
					options: { num_predict: p.maxTokens },
				},
			};
	}
}

/** A tool the model asks to have used: which one, with what. */
export interface ToolCall {
	id: string;
	name: string;
	input: Record<string, unknown>;
}

/** Part of a tool call as it arrives: which call it belongs to, and what it adds. */
interface CallPart {
	index: number;
	id?: string;
	name?: string;
	args?: string;
}

/** A tool the model may ask for, described once for every provider. */
export interface ToolSpec {
	name: string;
	description: string;
	/** JSON Schema of its input. */
	input: Record<string, unknown>;
}

/** One step of a conversation in which tools are used, in no provider's shape. */
export type ToolMsg =
	/** `own` is the step as the provider sent it, its reasoning included (see StreamResult). */
	| { role: "assistant"; text: string; calls: ToolCall[]; own?: unknown[] }
	| { role: "tool"; results: Array<{ id: string; content: string; failed?: boolean }> };

/** The request for the next step of a conversation that may use tools: the prompt as
 * `streamCall` sends it, then the steps so far. Null for a provider that isn't asked
 * this way; the caller then answers without tools. */
export function toolStreamCall(cfg: LLMConfig, p: StreamPrompt, steps: ToolMsg[], tools: ToolSpec[], o: StreamOptions = {}): StreamCall | null {
	if (!capabilities(cfg).tools) return null;
	if (cfg.provider === "openai" && openAIToolsByResponses(cfg.model)) return responsesCall(cfg, cfg.apiKey, p, steps, tools);
	const call = streamCall(cfg, p, o);
	if (!call || (call.kind !== "anthropic" && call.kind !== "chat")) return null;
	const webSearch = !!o.webSearch && capabilities(cfg).webSearch;
	const messages = call.body.messages as unknown[];
	if (call.kind === "anthropic") {
		call.body.tools = tools.map((t) => ({ name: t.name, description: t.description, input_schema: t.input }));
		if (webSearch) (call.body.tools as unknown[]).push({ type: "web_search_20250305", name: "web_search", max_uses: 3 });
		for (const step of steps) {
			if (step.role === "assistant") {
				messages.push({
					role: "assistant",
					// As it came where it can be: the model goes on from its own reasoning, and
					// a step with only part of it is refused.
					content: step.own ?? [...(step.text ? [{ type: "text", text: step.text }] : []), ...step.calls.map((c) => ({ type: "tool_use", id: c.id, name: c.name, input: c.input }))],
				});
			} else {
				messages.push({
					role: "user",
					content: step.results.map((r) => ({ type: "tool_result", tool_use_id: r.id, content: r.content, ...(r.failed ? { is_error: true } : {}) })),
				});
			}
		}
		return call;
	}
	call.body.tools = tools.map((t) => ({ type: "function", function: { name: t.name, description: t.description, parameters: t.input } }));
	// Grill Cloud runs the search on its side.
	if (webSearch && cfg.provider === "grillcloud") call.body.web_search = true;
	for (const step of steps) {
		if (step.role === "assistant") {
			messages.push({
				role: "assistant",
				content: step.text || null,
				// DeepSeek refuses the next request without the reasoning that led here.
				...(step.own?.length ? { reasoning_content: step.own.join("") } : {}),
				tool_calls: step.calls.map((c) => ({ id: c.id, type: "function", function: { name: c.name, arguments: JSON.stringify(c.input) } })),
			});
		} else {
			for (const r of step.results) messages.push({ role: "tool", tool_call_id: r.id, content: r.content });
		}
	}
	return call;
}

/** The same step asked of OpenAI's Responses API. Nothing is kept on OpenAI's side, so
 * its reasoning comes back encrypted and is sent along with the next step. */
function responsesCall(cfg: LLMConfig, apiKey: string, p: StreamPrompt, steps: ToolMsg[], tools: ToolSpec[]): StreamCall {
	const images = readsImages(cfg) ? (p.images ?? []) : [];
	const input: unknown[] = [
		{
			role: "user",
			content: [
				{ type: "input_text", text: p.cacheable ? `${p.cacheable}\n\n${p.rest}` : p.rest },
				...images.map((i) => ({ type: "input_image", image_url: `data:${i.mediaType};base64,${i.dataBase64}` })),
			],
		},
	];
	for (const step of steps) {
		if (step.role === "tool") {
			for (const r of step.results) input.push({ type: "function_call_output", call_id: r.id, output: r.content });
			continue;
		}
		input.push(...(step.own ?? [...(step.text ? [{ role: "assistant", content: step.text }] : []), ...step.calls.map(asFunctionCall)]));
	}
	return {
		kind: "responses",
		url: `${API_BASE.openai}/responses`,
		headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
		body: {
			model: cfg.model,
			instructions: p.system,
			input,
			tools: tools.map((t) => ({ type: "function", name: t.name, description: t.description, parameters: t.input, strict: false })),
			reasoning: { effort: "medium" },
			max_output_tokens: p.maxTokens,
			stream: true,
			store: false,
			include: ["reasoning.encrypted_content"],
		},
	};
}

const asFunctionCall = (c: ToolCall): Record<string, unknown> => ({ type: "function_call", call_id: c.id, name: c.name, arguments: JSON.stringify(c.input) });

/** What one piece of a stream said. */
export interface StreamPiece {
	text?: string;
	/** A new message begins: what it says is its own paragraph. */
	newMessage?: boolean;
	/** Part of the reply in the provider's own shape: a block or item that has begun or is
	 * whole, or what is added to one. */
	own?: { index: number; block?: Record<string, unknown>; delta?: Record<string, unknown> };
	/** DeepSeek's reasoning, which it wants back. */
	reasoning?: string;
	callParts?: CallPart[];
	truncated?: boolean;
	/** The provider reported a failure inside the stream. */
	error?: string;
	/** Grill Cloud's closing line: the balance and what the reply cost. */
	credits?: number;
	cost?: number;
}

type Loose = Record<string, unknown> | null | undefined;
const obj = (v: unknown): Loose => (v && typeof v === "object" ? (v as Record<string, unknown>) : null);
const str = (v: unknown): string => (typeof v === "string" ? v : "");

/** Read one decoded payload of a stream (or a whole reply from a server that ignored the
 * request to stream) in the provider's own shape. */
export function readPiece(kind: StreamKind, payload: unknown): StreamPiece {
	const j = obj(payload);
	if (!j) return {};
	const piece: StreamPiece = {};
	const err = j.error;
	if (err) piece.error = str(err) || str(obj(err)?.message) || "The provider reported an error.";
	const grill = obj(j.grill);
	if (grill) {
		if (typeof grill.credits === "number") piece.credits = grill.credits;
		if (typeof grill.cost === "number") piece.cost = grill.cost;
	}
	switch (kind) {
		case "anthropic": {
			const delta = obj(j.delta);
			if (j.type === "content_block_delta" && delta?.type === "text_delta") piece.text = str(delta.text);
			const index = typeof j.index === "number" ? j.index : 0;
			const block = obj(j.content_block);
			if (j.type === "content_block_start" && block) piece.own = { index, block };
			if (j.type === "content_block_delta" && delta) piece.own = { index, delta };
			if (j.type === "content_block_start" && block?.type === "tool_use") piece.callParts = [{ index, id: str(block.id), name: str(block.name) }];
			if (j.type === "content_block_delta" && delta?.type === "input_json_delta") piece.callParts = [{ index, args: str(delta.partial_json) }];
			if (j.type === "message_delta") {
				if (delta?.stop_reason === CUT_OFF.anthropic) piece.truncated = true;
				if (delta?.stop_reason === "refusal") piece.error = "The model declined this request (safety refusal).";
			}
			// Not streamed after all: the whole message.
			if (j.type === "message" && Array.isArray(j.content)) {
				piece.text = j.content.map((b) => (obj(b)?.type === "text" ? str(obj(b)?.text) : "")).join("");
				const uses = j.content.map(obj).filter((b) => b?.type === "tool_use");
				if (uses.length) piece.callParts = uses.map((b, i) => ({ index: i, id: str(b?.id), name: str(b?.name), args: JSON.stringify(b?.input ?? {}) }));
				if (j.stop_reason === CUT_OFF.anthropic) piece.truncated = true;
			}
			break;
		}
		case "chat": {
			const choice = obj(Array.isArray(j.choices) ? j.choices[0] : null);
			const text = str(obj(choice?.delta)?.content) || str(obj(choice?.message)?.content);
			if (text) piece.text = text;
			const reasoning = str(obj(choice?.delta)?.reasoning_content) || str(obj(choice?.message)?.reasoning_content);
			if (reasoning) piece.reasoning = reasoning;
			if (choice?.finish_reason === CUT_OFF.chat) piece.truncated = true;
			const asked = obj(choice?.delta)?.tool_calls ?? obj(choice?.message)?.tool_calls;
			if (Array.isArray(asked)) {
				piece.callParts = asked.map((c, i) => {
					const call = obj(c);
					const fn = obj(call?.function);
					const part: CallPart = { index: typeof call?.index === "number" ? call.index : i };
					if (str(call?.id)) part.id = str(call?.id);
					if (str(fn?.name)) part.name = str(fn?.name);
					if (str(fn?.arguments)) part.args = str(fn?.arguments);
					return part;
				});
			}
			break;
		}
		case "responses": {
			const index = typeof j.output_index === "number" ? j.output_index : 0;
			const item = obj(j.item);
			if (j.type === "error") piece.error = str(j.message) || piece.error || "The provider reported an error.";
			if (j.type === "response.output_text.delta" || j.type === "response.refusal.delta") piece.text = str(j.delta);
			if (j.type === "response.output_item.added" && item?.type === "message") piece.newMessage = true;
			if (j.type === "response.output_item.added" && item?.type === "function_call") piece.callParts = [{ index, id: str(item.call_id), name: str(item.name) }];
			if (j.type === "response.function_call_arguments.delta") piece.callParts = [{ index, args: str(j.delta) }];
			if (j.type === "response.output_item.done" && item) piece.own = { index, block: item };
			// The closing event holds the whole response; one that wasn't streamed is one.
			const response = j.object === "response" ? j : obj(j.response);
			if (response?.status === "failed") piece.error = str(obj(response.error)?.message) || "The provider reported an error.";
			if (response?.status === "incomplete") {
				if (obj(response.incomplete_details)?.reason === CUT_OFF.responses) piece.truncated = true;
				else piece.error = "The model declined this request (safety refusal).";
			}
			if (response === j && Array.isArray(j.output)) {
				const items = j.output.map(obj);
				piece.text = items
					.filter((i) => i?.type === "message" && Array.isArray(i.content))
					.map((i) => (i?.content as unknown[]).map((c) => str(obj(c)?.text) || str(obj(c)?.refusal)).join(""))
					.join("\n\n");
				piece.callParts = items.flatMap((i, n) => (i?.type === "function_call" ? [{ index: n, id: str(i.call_id), name: str(i.name), args: str(i.arguments) }] : []));
			}
			break;
		}
		case "gemini": {
			const cand = obj(Array.isArray(j.candidates) ? j.candidates[0] : null);
			const parts = obj(cand?.content)?.parts;
			if (Array.isArray(parts)) piece.text = parts.map((part) => str(obj(part)?.text)).join("");
			if (cand?.finishReason === CUT_OFF.gemini) piece.truncated = true;
			break;
		}
		case "ollama": {
			const text = str(obj(j.message)?.content);
			if (text) piece.text = text;
			if (j.done_reason === CUT_OFF.ollama) piece.truncated = true;
			break;
		}
	}
	return piece;
}

/** Split what has arrived into whole lines, keeping the unfinished last one for the
 * next read. Returns the payload of each line that carries one: the text after `data:`
 * in an event stream, the line itself where every line is an object. */
export function takeLines(pending: string, kind: StreamKind): { payloads: string[]; pending: string } {
	const lines = pending.split(/\r?\n/);
	const rest = lines.pop() ?? "";
	const payloads: string[] = [];
	for (const line of lines) {
		if (kind === "ollama") {
			if (line.trim()) payloads.push(line.trim());
		} else if (line.startsWith("data:")) {
			const data = line.slice(5).trim();
			if (data && data !== "[DONE]") payloads.push(data);
		}
	}
	return { payloads, pending: rest };
}

/** A local reasoning model that thinks out loud despite being asked not to: what it
 * thought is not part of the reply, finished or not. */
export function withoutThinking(text: string): string {
	return text.replace(/<think>[\s\S]*?(<\/think>|$)/gi, "").trimStart();
}

export interface StreamResult {
	text: string;
	truncated: boolean;
	/** The tools the model asked for, in order. Empty for a plain reply. */
	calls: ToolCall[];
	/** With calls, the reply in the provider's own shape, to send back with what came of
	 * them: Anthropic's blocks, OpenAI's items, or DeepSeek's reasoning. Left out where
	 * the provider needs nothing beyond the text and the calls. */
	own?: unknown[];
}

/** The provider's own blocks, put together from a stream. */
class OwnReply {
	private blocks = new Map<number, Record<string, unknown>>();
	private reasoning = "";

	note(piece: StreamPiece): void {
		this.reasoning += piece.reasoning ?? "";
		if (!piece.own) return;
		const { index, block, delta } = piece.own;
		if (block) this.blocks.set(index, { ...block });
		const b = this.blocks.get(index);
		if (!b || !delta) return;
		if (delta.type === "text_delta") b.text = str(b.text) + str(delta.text);
		if (delta.type === "thinking_delta") b.thinking = str(b.thinking) + str(delta.thinking);
		if (delta.type === "signature_delta") b.signature = str(b.signature) + str(delta.signature);
		if (delta.type === "citations_delta") b.citations = [...(Array.isArray(b.citations) ? (b.citations as unknown[]) : []), delta.citation];
		if (delta.type === "input_json_delta") b.input = (typeof b.input === "string" ? b.input : "") + str(delta.partial_json);
	}

	/** The whole reply, for a server that didn't stream it. */
	whole(kind: StreamKind, payload: unknown): void {
		const list = kind === "anthropic" ? obj(payload)?.content : kind === "responses" ? obj(payload)?.output : null;
		if (Array.isArray(list)) list.forEach((b, index) => obj(b) && this.blocks.set(index, { ...obj(b) }));
	}

	/** Every call Grill answers is in it, and in the words Grill read: an answer to a call
	 * that isn't there is refused. */
	finish(kind: StreamKind, calls: ToolCall[], keepReasoning: boolean): Pick<StreamResult, "own"> {
		const own = this.assembled(kind, calls, keepReasoning);
		return own ? { own } : {};
	}

	private assembled(kind: StreamKind, calls: ToolCall[], keepReasoning: boolean): unknown[] | undefined {
		if (!calls.length) return undefined;
		if (kind === "chat") return keepReasoning && this.reasoning ? [this.reasoning] : undefined;
		if (!this.blocks.size) return undefined;
		const blocks = [...this.blocks.entries()].sort((a, b) => a[0] - b[0]).map(([, b]) => b);
		if (kind === "responses") {
			const out = blocks.filter((b) => b.type !== "function_call" || calls.some((c) => c.id === b.call_id));
			for (const c of calls) {
				const at = out.findIndex((b) => b.type === "function_call" && b.call_id === c.id);
				if (at < 0) out.push(asFunctionCall(c));
				else if ("__unreadable" in c.input) out[at] = asFunctionCall(c);
			}
			return out;
		}
		return blocks
			.filter((b) => b.type !== "text" || str(b.text))
			.map((b) => {
				const call = b.type === "tool_use" ? calls.find((c) => c.id === b.id) : undefined;
				if (call) return { ...b, input: call.input };
				if (typeof b.input !== "string") return b;
				try {
					return { ...b, input: JSON.parse(b.input || "{}") as unknown };
				} catch {
					return { ...b, input: {} };
				}
			});
	}
}

/** Put the parts of each tool call together. A call whose arguments don't parse is
 * kept with none, so the model is told its request was unreadable instead of the turn
 * being lost. */
function assemble(parts: Map<number, { id: string; name: string; args: string }>): ToolCall[] {
	return [...parts.entries()]
		.sort((a, b) => a[0] - b[0])
		.filter(([, c]) => c.name)
		.map(([index, c]) => {
			let input: Record<string, unknown> = {};
			try {
				const parsed: unknown = c.args.trim() ? JSON.parse(c.args) : {};
				if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) input = parsed as Record<string, unknown>;
			} catch {
				input = { __unreadable: c.args.slice(0, 200) };
			}
			return { id: c.id || `call_${index}`, name: c.name, input };
		});
}

export interface StreamRun {
	/** Called with all of the reply heard so far, each time more arrives. */
	onText(soFar: string): void;
	/** How long the stream may stay silent before it is given up on. */
	idleMs: number;
	/** Stops the request: the user left the conversation. */
	signal?: AbortSignal;
	onCloud?(credits: number | undefined, cost: number | undefined): void;
	fetch?: typeof fetch;
}

/** Ask, and read the reply as it is written. Throws `StreamUnavailable` while nothing
 * has been written; after that, an ordinary error saying the reply broke off. */
export async function streamText(call: StreamCall, run: StreamRun): Promise<StreamResult> {
	// Stopped before it was sent: a signal already used up tells no listener.
	if (run.signal?.aborted) throw new DOMException("Stopped.", "AbortError");
	const send = run.fetch ?? fetch;
	const stop = new AbortController();
	let timedOut = false;
	let timer = 0;
	const alive = (): void => {
		window.clearTimeout(timer);
		timer = window.setTimeout(() => {
			timedOut = true;
			stop.abort();
		}, run.idleMs);
	};
	const left = (): void => stop.abort();
	run.signal?.addEventListener("abort", left);
	let text = "";
	let truncated = false;
	const parts = new Map<number, { id: string; name: string; args: string }>();
	const own = new OwnReply();
	const keepReasoning = call.url.startsWith(API_BASE.deepseek);
	const note = (piece: StreamPiece): void => {
		own.note(piece);
		for (const part of piece.callParts ?? []) {
			// The input of a tool the provider runs itself (its web search) comes in the
			// same pieces as a tool call, under a block never started as one: not Grill's.
			if (!parts.has(part.index) && !part.id && !part.name) continue;
			const call = parts.get(part.index) ?? { id: "", name: "", args: "" };
			if (part.id) call.id = part.id;
			if (part.name) call.name = part.name;
			if (part.args) call.args += part.args;
			parts.set(part.index, call);
		}
	};
	const shown = (): string => (call.kind === "ollama" ? withoutThinking(text) : text);
	const take = (payload: string): void => {
		let parsed: unknown;
		try {
			parsed = JSON.parse(payload);
		} catch {
			return; // a keep-alive or a line cut in a way no provider should cut it
		}
		const piece = readPiece(call.kind, parsed);
		if (piece.credits !== undefined || piece.cost !== undefined) run.onCloud?.(piece.credits, piece.cost);
		if (piece.error) throw new Error(piece.error);
		if (piece.truncated) truncated = true;
		note(piece);
		if (piece.newMessage && text.trim()) text = `${text.trimEnd()}\n\n`;
		if (piece.text) {
			text += piece.text;
			run.onText(shown());
		}
	};
	try {
		alive();
		let resp: Response;
		try {
			resp = await send(call.url, { method: "POST", headers: call.headers, body: JSON.stringify(call.body), signal: stop.signal });
		} catch (e) {
			if (run.signal?.aborted) throw e;
			throw new StreamUnavailable(timedOut ? "no answer in time" : "could not be reached", e);
		}
		// A refusal is told properly by the request that doesn't stream: it knows each
		// provider's errors and which are worth waiting out.
		if (!resp.ok) {
			await resp.text().catch(() => "");
			throw new StreamUnavailable(`status ${resp.status}`);
		}
		const type = resp.headers.get("content-type") ?? "";
		if (!resp.body || !/event-stream|ndjson/.test(type)) {
			// Answered, but whole. It has been paid for, so it is used, not asked again.
			const payload: unknown = await resp.json().catch(() => null);
			const whole = readPiece(call.kind, payload);
			own.whole(call.kind, payload);
			if (whole.error) throw new Error(whole.error);
			note(whole);
			if (!whole.text && !parts.size) throw new StreamUnavailable("an empty reply");
			text = whole.text ?? "";
			if (text) run.onText(shown());
			const calls = assemble(parts);
			return { text: shown(), truncated: !!whole.truncated, calls, ...own.finish(call.kind, calls, keepReasoning) };
		}
		const reader = resp.body.getReader();
		const decoder = new TextDecoder();
		let pending = "";
		try {
			for (;;) {
				const { done, value } = await reader.read();
				alive();
				if (done) break;
				const lines = takeLines(pending + decoder.decode(value, { stream: true }), call.kind);
				pending = lines.pending;
				lines.payloads.forEach(take);
			}
			// A last line with no newline after it.
			takeLines(`${pending}\n`, call.kind).payloads.forEach(take);
		} catch (e) {
			if (run.signal?.aborted) throw e;
			// Asked again without streaming, which knows each provider's errors; what went
			// wrong here is kept as the cause.
			if (!shown() && !parts.size) throw new StreamUnavailable(timedOut ? "no answer in time" : "broke off before it began", e);
			if (e instanceof Error && e.name !== "AbortError" && !(e instanceof TypeError)) throw e;
			throw new Error(timedOut ? "The reply stopped arriving part way through. Try again." : "The reply broke off part way through. Try again.");
		}
		const calls = assemble(parts);
		if (!shown() && !calls.length) throw new StreamUnavailable("an empty reply");
		return { text: shown(), truncated, calls, ...own.finish(call.kind, calls, keepReasoning) };
	} finally {
		window.clearTimeout(timer);
		run.signal?.removeEventListener("abort", left);
	}
}
