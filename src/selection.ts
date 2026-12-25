/**
 * What Chat is asked when it is started from text selected in a note: the passage,
 * quoted, under one line saying what to do with it. Pure text, so it can be tested.
 */

export type SelectionAsk = "ask" | "explain" | "rewrite" | "note";

/** The things that can be done with a selection, in the order they are offered. */
export const SELECTION_ASKS: Array<{ id: SelectionAsk; command: string; menu: string }> = [
	{ id: "ask", command: "Ask about the selection", menu: "Ask about this" },
	{ id: "explain", command: "Explain the selection", menu: "Explain" },
	{ id: "rewrite", command: "Rewrite the selection", menu: "Rewrite" },
	{ id: "note", command: "Make a note from the selection", menu: "Make a note" },
];

/** As much of a selection as is quoted. The whole note is sent with the message
 * anyway; this only has to say which part is meant. */
export const SELECTION_MAX = 4000;

const LEAD: Record<SelectionAsk, string> = {
	ask: "About this part of the note:",
	explain: "Explain this part of the note:",
	rewrite: "Rewrite this part of the note so it reads more clearly. Keep the meaning, and reply with the rewritten text only:",
	note: "Write a note of its own from this part of the note. Start with a title line, and reply with the note only:",
};

/** The selection as a quote: each line marked, cut at a line where it is too long. */
export function quoteSelection(selected: string): string {
	let text = selected.replace(/\r\n?/g, "\n").trim();
	if (text.length > SELECTION_MAX) {
		const cut = text.slice(0, SELECTION_MAX);
		const line = cut.lastIndexOf("\n");
		text = `${(line > SELECTION_MAX / 2 ? cut.slice(0, line) : cut).trimEnd()}\n[...]`;
	}
	return text
		.split("\n")
		.map((l) => (l ? `> ${l}` : ">"))
		.join("\n");
}

/** The message for one of the asks. "ask" ends open, for the question to be typed
 * under it; the others are sent as they are. Empty when nothing is selected. */
export function selectionMessage(kind: SelectionAsk, selected: string): string {
	if (!selected.trim()) return "";
	const quoted = `${LEAD[kind]}\n\n${quoteSelection(selected)}`;
	return kind === "ask" ? `${quoted}\n\n` : quoted;
}

/** A saved prompt as it is used: the note's text without its properties. */
export function promptText(raw: string): string {
	return raw
		.replace(/\r\n?/g, "\n")
		.replace(/^---\n[\s\S]*?\n---(\n|$)/, "")
		.trim();
}

/** A saved prompt with the selection in it. `{{selection}}` says where the selected
 * text goes; without it, the selection is quoted under the prompt. */
export function promptMessage(prompt: string, selected: string): string {
	const text = promptText(prompt);
	if (!text) return "";
	const has = !!selected.trim();
	if (/\{\{\s*selection\s*\}\}/i.test(text)) {
		const quoted = has ? `\n\n${quoteSelection(selected)}\n\n` : "";
		return text.replace(/\s*\{\{\s*selection\s*\}\}\s*/gi, () => quoted || " ").trim();
	}
	return has ? `${text}\n\n${quoteSelection(selected)}` : text;
}

/** The first run's "Clean up a note", and a prompt of its own after that. */
export const CLEAN_UP = "Clean up this note: fix the headings, spelling and formatting. Keep my wording, and don't add or remove facts.";

/** Prompts that come with Grill, offered above the saved ones: things worth asking of
 * any note, whatever it is for. */
export const STARTER_PROMPTS: Array<{ name: string; text: string }> = [
	{ name: "Clean up", text: CLEAN_UP },
	{ name: "Summarise", text: "Summarise this note in five bullet points, in plain words." },
	{ name: "Find the gaps", text: "What is missing, unclear or contradictory in this note?" },
	{ name: "Pull out tasks", text: "List every task, decision and open question in this note." },
	{ name: "Explain simply", text: "Explain this note as if I were new to the subject." },
];

/** What a new saved prompt starts as. */
export const NEW_PROMPT = "Summarise this in five bullet points, in plain words.\n";

export interface ClaudeModel {
	id: string;
	name: string;
	earlier?: boolean;
}

/** Claude Code's models, for when it hasn't said which it has (see claudeModelsFrom);
 * "" leaves the choice to Claude Code. */
export const CLAUDE_MODELS: ClaudeModel[] = [
	{ id: "", name: "Default model" },
	{ id: "claude-fable-5-2", name: "Claude Fable 5.2" },
	{ id: "claude-opus-5-6", name: "Claude Opus 5.6" },
	{ id: "claude-sonnet-5-6", name: "Claude Sonnet 5.6" },
	{ id: "claude-haiku-5-5", name: "Claude Haiku 5.5" },
	{ id: "claude-fable-5-1", name: "Claude Fable 5.1", earlier: true },
	{ id: "claude-opus-5-5", name: "Claude Opus 5.5", earlier: true },
	{ id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5", earlier: true },
	{ id: "claude-fable-5", name: "Claude Fable 5", earlier: true },
	{ id: "claude-opus-5", name: "Claude Opus 5", earlier: true },
	{ id: "claude-opus-4-8", name: "Claude Opus 4.8", earlier: true },
	{ id: "claude-opus-4-7", name: "Claude Opus 4.7", earlier: true },
	{ id: "claude-opus-4-6", name: "Claude Opus 4.6", earlier: true },
	{ id: "claude-sonnet-5", name: "Claude Sonnet 5", earlier: true },
	{ id: "claude-sonnet-4-6", name: "Claude Sonnet 4.6", earlier: true },
	{ id: "claude-haiku-4-5", name: "Claude Haiku 4.5", earlier: true },
];

/** The short names Claude Code also takes, as kept by Grill before 8.7.2: each now
 * reads as the current model of its family. */
export const CLAUDE_MODEL_ALIASES: Record<string, string> = {
	fable: "claude-fable-5-2",
	opus: "claude-opus-5-6",
	sonnet: "claude-sonnet-5-6",
	haiku: "claude-haiku-5-5",
};

/** Without the release date some ids end in, so one model has one id. */
const undated = (id: string): string => id.replace(/-\d{8}$/, "");

/** What to call a Claude model known only by its id: "claude-opus-5-6" is Claude Opus 5.6. */
export function claudeModelName(id: string): string {
	const known = CLAUDE_MODELS.find((m) => m.id === undated(id));
	if (known) return known.name;
	const m = /^claude-([a-z]+)-(\d+(?:-\d{1,2})?)$/.exec(undated(id));
	return m ? `Claude ${m[1][0].toUpperCase()}${m[1].slice(1)} ${m[2].replace("-", ".")}` : id;
}

/** The list Claude Code gives of its models, as Grill's picker shows it: by the id of the
 * model itself, so a choice stays the model that was chosen. Its own default is the first
 * entry, as "Default model". */
export function claudeModelsFrom(listed: Array<{ value: string; resolvedModel?: string; displayName: string; overflow?: boolean }>): ClaudeModel[] {
	const models: ClaudeModel[] = [CLAUDE_MODELS[0]];
	for (const m of listed) {
		const id = m.resolvedModel || m.value;
		if (m.value === "default" || !id || models.some((k) => k.id === id)) continue;
		const name = id.startsWith("claude-") && !/^claude\b/i.test(m.displayName) ? `Claude ${m.displayName}` : m.displayName || claudeModelName(id);
		models.push({ id, name, ...(m.overflow ? { earlier: true } : {}) });
	}
	return models;
}

/** The picker's list and which entry is chosen. A chosen model the list lacks is added,
 * so what runs is always what is shown. */
export function claudeModelChoice(models: ClaudeModel[], chosen: string): { models: ClaudeModel[]; now: ClaudeModel } {
	const found = models.find((m) => undated(m.id) === undated(chosen));
	if (found) return { models, now: found };
	const now = { id: chosen, name: claudeModelName(chosen) };
	return { models: [models[0], now, ...models.slice(1)], now };
}
