/** The model providers Grill can call: who they are, their defaults, what each can do,
 * and the config a call is made with. No requests here (see transport.ts). */

import type { ImageInput } from "./images";
import { cloud, cloudEnabled, type CloudHeard } from "./cloud";

export type ProviderId = "anthropic" | "openai" | "gemini" | "deepseek" | "ollama" | "custom" | "grillcloud";

export interface ProviderInfo {
	label: string;
	defaultModel: string;
	keyPlaceholder: string;
	keyUrl: string;
	needsKey: boolean;
	/** Shown when the live model list cannot be fetched. */
	fallbackModels: string[];
	/** Whether this model reads pictures. */
	vision: (model: string) => boolean;
	/** Has an embeddings API: gates the semantic bridge prefilter (bridges.ts) before a
	 * call is tried. Anthropic and DeepSeek have none. */
	embeddings: boolean;
	/** Can be given tools in Chat. Grill Cloud's depends on its server (see capabilities). */
	tools: boolean;
	/** On the user's own machine or endpoint: given longer, and smaller prompts. */
	local: boolean;
}

export const PROVIDERS: Record<ProviderId, ProviderInfo> = {
	anthropic: {
		label: "Anthropic (Claude)",
		// The current Sonnet: same price as Sonnet 5.5, which it replaces.
		defaultModel: "claude-sonnet-5-6",
		keyPlaceholder: "sk-ant-...",
		keyUrl: "console.anthropic.com",
		needsKey: true,
		fallbackModels: ["claude-sonnet-5-6", "claude-opus-5-6", "claude-fable-5-2", "claude-haiku-5-5"],
		vision: () => true,
		embeddings: false,
		tools: true,
		local: false,
	},
	openai: {
		label: "OpenAI (ChatGPT)",
		// Astra, Sol, Terra, Luna: from the most capable to the cheapest. Terra is the slot
		// gpt-5-mini held, and OpenAI names 6.1 Terra as its replacement; it costs half
		// what 5.6 Terra did.
		defaultModel: "gpt-6.1-terra",
		keyPlaceholder: "sk-...",
		keyUrl: "platform.openai.com",
		needsKey: true,
		fallbackModels: ["gpt-6.1-terra", "gpt-6.2-sol", "gpt-6.3-astra", "gpt-6-luna"],
		vision: (m) => /^(gpt-4o|gpt-4\.1|gpt-([5-9]|\d\d)|chatgpt|o[0-9])/i.test(m),
		embeddings: true,
		tools: true,
		local: false,
	},
	gemini: {
		label: "Google (Gemini)",
		// Helium is the stable model Google points new projects to, and has a free tier, as
		// 3.8 Flash did; they cost the same from 2027.
		defaultModel: "gemini-helium",
		keyPlaceholder: "AIza...",
		keyUrl: "aistudio.google.com",
		needsKey: true,
		fallbackModels: ["gemini-helium", "gemini-4-neon", "gemini-4-carbon", "gemini-3.8-flash"],
		vision: () => true,
		embeddings: true,
		tools: false,
		local: false,
	},
	deepseek: {
		label: "DeepSeek",
		// deepseek-flash is V4.1 Flash (2026-09-10). deepseek-v4-flash and deepseek-chat
		// are legacy names DeepSeek only "temporarily" routes to it.
		defaultModel: "deepseek-flash",
		keyPlaceholder: "sk-...",
		keyUrl: "platform.deepseek.com",
		needsKey: true,
		fallbackModels: ["deepseek-flash", "deepseek-v4-pro"],
		// Flash reads pictures since V4.1; Pro does not.
		vision: (m) => /flash/i.test(m),
		embeddings: false,
		tools: true,
		local: false,
	},
	ollama: {
		label: "Ollama (local)",
		defaultModel: "qwen3:8b",
		keyPlaceholder: "",
		keyUrl: "ollama.com",
		needsKey: false,
		fallbackModels: [],
		vision: (m) => /(llava|vision|-vl\b|moondream|bakllava|minicpm-v|gemma3|llama3\.2-vision|qwen2(\.5)?-?vl)/i.test(m),
		embeddings: true,
		tools: false,
		local: true,
	},
	custom: {
		label: "Custom (OpenAI-compatible)",
		defaultModel: "",
		keyPlaceholder: "sk-...",
		keyUrl: "",
		// Base URL is the binding requirement (enforced in llmConfig); a blank key
		// is allowed so local servers like LM Studio work without one.
		needsKey: false,
		fallbackModels: [],
		vision: () => false,
		embeddings: true,
		tools: true,
		local: true,
	},
	grillcloud: {
		label: "Grill Cloud (no API key)",
		// The server picks the model; this name is only what the screen calls it.
		defaultModel: "Grill Cloud",
		keyPlaceholder: "grill_...",
		keyUrl: "",
		needsKey: true, // a Grill Cloud key, made on this device, not an API key
		fallbackModels: ["Grill Cloud"],
		vision: () => true,
		embeddings: false,
		tools: false,
		local: false,
	},
};

/** The providers to offer in a picker. Grill Cloud only once it has somewhere to
 * talk to (see cloud.ts). */
export function offeredProviders(): Array<[ProviderId, ProviderInfo]> {
	return (Object.entries(PROVIDERS) as Array<[ProviderId, ProviderInfo]>).filter(
		([id]) => id !== "grillcloud" || cloudEnabled(),
	);
}

/** Every model a provider's default has ever been, before the current one. Settings
 * store the whole models map, so an install keeps whatever was the default when it
 * was set up. migrateLegacyModels moves exactly these onto the current default once;
 * any model the user picked themselves is left alone. Append on every default change. */
export const LEGACY_DEFAULTS: Partial<Record<ProviderId, string[]>> = {
	anthropic: ["claude-sonnet-5", "claude-sonnet-5-5"],
	openai: ["gpt-5-mini", "gpt-5.6-terra"],
	gemini: ["gemini-2.5-flash", "gemini-3.7-flash", "gemini-3.8-flash"],
	deepseek: ["deepseek-chat", "deepseek-v4-flash"],
};

/** The defaults of the version before this one: all an install that has already been moved
 * once can still be on without having chosen it. */
export const LAST_DEFAULTS: Partial<Record<ProviderId, string[]>> = {
	anthropic: ["claude-sonnet-5-5"],
	openai: ["gpt-5.6-terra"],
	gemini: ["gemini-3.8-flash"],
};

/** Move any provider still on a former shipped default to the current one. Returns
 * whether anything changed. Pure, so it's tested directly. */
export function migrateLegacyModels(models: Partial<Record<ProviderId, string>>, former = LEGACY_DEFAULTS): boolean {
	let changed = false;
	for (const [p, old] of Object.entries(former) as Array<[ProviderId, string[]]>) {
		const current = models[p];
		if (current && old.includes(current)) {
			models[p] = PROVIDERS[p].defaultModel;
			changed = true;
		}
	}
	return changed;
}

/** What Grill Cloud's server has said it can do, and where to report what its replies
 * say about the account. Held by the plugin's CloudAccount. */
export interface CloudLink {
	/** It can write a Chat reply as a stream. */
	streams: boolean;
	/** The model may ask for tools. */
	tools: boolean;
	/** Chat with tools may search the web. */
	search: boolean;
	heard: CloudHeard;
}

/** A model reached over HTTP: a provider, its key and the model. */
export interface ModelConfig {
	provider: ProviderId;
	apiKey: string;
	model: string;
	/** Ollama server URL, e.g. http://localhost:11434 */
	baseUrl?: string;
	/** Set on a Grill Cloud config: see CloudLink. */
	cloud?: CloudLink;
	agent?: undefined;
}

/** An agent program standing in for a model (agentjson.ts): each request goes to it whole,
 * as one JSON answer. */
export interface AgentConfig {
	/** Which program: "claudecode", "codex" or "opencode" (see engines.ts). */
	engine: string;
	/** The program's name, where a model's would be shown. */
	model: string;
	agent: (system: string, user: string, schema: Record<string, unknown>, signal: AbortSignal, images: ImageInput[]) => Promise<unknown>;
	/** The program reads pictures sent with a request (Claude Code and Codex do). */
	agentImages: boolean;
	provider?: undefined;
}

export type LLMConfig = ModelConfig | AgentConfig;

/** Whether this provider and model can read image inputs. */
/** Whether pictures sent with a request reach the model: an agent program that reads
 * them, or a model that does. */
export function readsImages(cfg: LLMConfig): boolean {
	return cfg.agent ? cfg.agentImages : supportsVision(cfg.provider, cfg.model);
}

export function supportsVision(provider: ProviderId, model: string): boolean {
	return PROVIDERS[provider].vision(model);
}

/** Whether this provider has an embeddings endpoint at all — gates the semantic
 * bridge prefilter (bridges.ts's detectSemanticBridgeCandidates) before a call is
 * ever attempted. Anthropic has no first-party embeddings API (they point users at
 * a separate vendor); DeepSeek has none either. Coverage is real but uneven — the
 * settings UI (main.ts) states this plainly rather than implying it works for
 * every provider. */
export function supportsEmbeddings(provider: ProviderId): boolean {
	return PROVIDERS[provider].embeddings;
}

/** What to call a provider in a sentence. */
export function who(provider: ProviderId): string {
	return provider === "custom" ? "Your endpoint" : PROVIDERS[provider].label.replace(/ \(.*$/, "");
}

/** Whether an Anthropic model takes `output_config.effort`. Every model since Opus 4.5
 * does, so the few older ones that reject it are named and a new one needs no change. */
export function anthropicTakesEffort(model: string): boolean {
	return model.startsWith("claude-") && !/^claude-(\d|instant|haiku-4|sonnet-4(?!-[6-9]\b)|opus-4(?!-[5-9]\b))/.test(model);
}

/** Where each provider's API is. Ollama's is the user's own server (see ollamaUrl). */
export const API_BASE = {
	anthropic: "https://api.anthropic.com/v1",
	openai: "https://api.openai.com/v1",
	deepseek: "https://api.deepseek.com",
	gemini: "https://generativelanguage.googleapis.com/v1beta",
} as const;

export const OLLAMA_DEFAULT_URL = "http://localhost:11434";

/** The Ollama server to call, without a trailing slash. */
export function ollamaUrl(baseUrl: string | undefined): string {
	return (baseUrl ?? OLLAMA_DEFAULT_URL).replace(/\/$/, "");
}

/** The headers every Anthropic request carries. */
export function anthropicAuth(apiKey: string): Record<string, string> {
	return { "x-api-key": apiKey, "anthropic-version": "2023-06-01" };
}

/** An OpenAI reasoning model, which takes reasoning_effort. */
export function isOpenAIReasoning(model: string): boolean {
	return /^(gpt-([5-9]|\d\d)|o\d)/.test(model);
}

/** An OpenAI model that uses tools only through the Responses API: from GPT-6 on, Chat
 * Completions refuses a request that carries them. */
export function openAIToolsByResponses(model: string): boolean {
	return /^gpt-([6-9]|\d\d)/.test(model);
}

/** A Gemini model that takes a thinking level: from Gemini 4 on, they think at length
 * unless told how much, out of the same budget as the reply. */
export function geminiTakesLevel(model: string): boolean {
	return /^gemini-([4-9]|\d\d|helium)/.test(model);
}

/** The most a Gemini model may write. Those that think at length get the least Google
 * advises for them, or the thinking leaves no room for the answer. */
export function geminiRoom(model: string, tokens: number): number {
	return geminiTakesLevel(model) ? Math.max(tokens, 32_768) : tokens;
}

/** The stop reason that means a reply was cut off by its token budget, by API shape. */
export const CUT_OFF = { anthropic: "max_tokens", chat: "length", responses: "max_output_tokens", gemini: "MAX_TOKENS", ollama: "length" } as const;

/** What a model config can do, in one place: everything that differs by provider and
 * isn't how the request is spelled. */
export interface Capabilities {
	/** Chat may give it tools: the vault's and the rest. */
	tools: boolean;
	/** Its replies can be streamed. */
	streams: boolean;
	/** The provider's own web search: Anthropic, directly or through Grill Cloud. */
	webSearch: boolean;
	vision: boolean;
	embeddings: boolean;
	/** On the user's own machine or endpoint: given longer, and smaller prompts. */
	local: boolean;
	/** Spends Grill Cloud credits, so nothing runs in the background on it. */
	metered: boolean;
	/** An Anthropic model that takes an effort setting. */
	effort: boolean;
}

export function capabilities(cfg: LLMConfig): Capabilities {
	if (cfg.agent) {
		return { tools: false, streams: false, webSearch: false, vision: cfg.agentImages, embeddings: false, local: false, metered: false, effort: false };
	}
	const p = cfg.provider;
	const hosted = p === "grillcloud";
	return {
		tools: hosted ? !!cfg.cloud?.streams && !!cfg.cloud.tools : PROVIDERS[p].tools,
		streams: hosted ? !!cfg.cloud?.streams && !!cloud.url : true,
		webSearch: p === "anthropic" || (hosted && !!cfg.cloud?.search),
		vision: supportsVision(p, cfg.model),
		embeddings: supportsEmbeddings(p),
		local: PROVIDERS[p].local,
		metered: hosted,
		effort: p === "anthropic" && anthropicTakesEffort(cfg.model),
	};
}
