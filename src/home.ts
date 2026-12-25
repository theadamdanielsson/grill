/**
 * The home screen: a few things worth doing, and one box to say what you want instead.
 *
 * Draws only. What each suggestion starts, and what a typed message means, is decided
 * by the view that calls this; nothing here reads or changes the record.
 */

import { renderGrillFlame } from "./icon";
import { attachPicker, type PickSource } from "./mention";

export interface HomeSuggestion {
	label: string;
	/** One line of fact under the name: where the misses are, how the note has gone. */
	detail?: string;
	/** Shown at the end of the row: how many questions or notes it covers. */
	count?: string;
	run(): void;
	/** Resolves to why this can't be started right now, or null when it can. Looked up
	 * after the row is drawn; a reason takes the count's place and the row goes dead. */
	check?(): Promise<string | null>;
}

export interface HomeRecent {
	title: string;
	open(): void;
}

/** What the middle of the screen shows: a note, and the notes around it. */
export interface HomeAround {
	/** The note at the fire, or null when none is open and these are the vault's main notes. */
	title: string;
	line: string;
	notes: Array<{ name: string; about?: string }>;
}

/** Says how the wait is going, under the message. */
export type Waiting = (text: string) => void;

export interface HomeCredits {
	/** Share of the last top-up still left, 0 to 1. */
	left: number;
	low: boolean;
	label: string;
}

export interface HomeData {
	suggestions: HomeSuggestion[];
	around?: HomeAround | null;
	/** The conversation or session last had, to pick up from. */
	last: HomeRecent | null;
	/** The note open beside the pane, when it can be read. It rides along with what is
	 * typed, as a chip that can be taken off. */
	openNote: string | null;
	/** What answers: its name, and the way to change it. */
	engine: { name: string; open(): void };
	/** Claude Code's permission level, when it is what answers: its name, what it
	 * means, and a step to the next one. */
	level?: { name: string; says: string; next(): void } | null;
	/** Which model answers, when there is a choice: its name, and a list to pick from,
	 * opened at the button. */
	model?: { name: string; open(at: HTMLElement): void } | null;
	/** The prompts, Grill's own and the saved ones: a list opened at the button, and
	 * what to do with the one picked. */
	prompts?: { open(at: HTMLElement, use: (text: string) => void): void } | null;
	/** What `@` and `/` in the box offer. */
	pick?: PickSource;
	/** Lets pictures be pasted or dropped into the box. */
	attach?(input: HTMLTextAreaElement): void;
	placeholder: string;
	/** Ask or say what to do: nothing is graded. What was typed, trimmed (empty when
	 * pressed on an empty box), and whether the open note's chip was still on. The
	 * buttons wait for what it returns, so one press is one message. */
	send(text: string, withOpenNote: boolean, waiting: Waiting): void | Promise<void>;
	/** Be asked instead, and have it count. The same two, and the button, for a list of
	 * what there is to test when nothing was typed. */
	test(text: string, withOpenNote: boolean, at: HTMLElement, waiting: Waiting): void | Promise<void>;
	showProgress: () => void;
	showQuestions: () => void;
	showChats: () => void;
}

/** How much is left, as a ring with no number on it: a balance that ticks down in
 * view while you study is a distraction, a ring that slowly empties is not. Drawn
 * small, as a mark inside Grill Cloud's button under the chat box, which does the
 * clicking. */
export function renderCreditsRing(parent: HTMLElement, c: HomeCredits): void {
	const btn = parent.createSpan({ cls: "grill-credits-ring", attr: { "aria-label": c.label, title: c.label, role: "img" } });
	btn.toggleClass("is-low", c.low);
	const svg = btn.createSvg("svg", { attr: { viewBox: "0 0 24 24", width: "15", height: "15", "aria-hidden": "true" } });
	const r = 8;
	const around = 2 * Math.PI * r;
	const ring = (cls: string): SVGElement =>
		svg.createSvg("circle", { cls, attr: { cx: "12", cy: "12", r: String(r), fill: "none", "stroke-width": "4" } });
	ring("grill-credits-track");
	const left = ring("grill-credits-left");
	const share = Math.max(0, Math.min(1, c.left));
	left.setAttribute("stroke-dasharray", `${(share * around).toFixed(2)} ${around.toFixed(2)}`);
	left.setAttribute("transform", "rotate(-90 12 12)");
}

/** Where up to six notes sit round the flame, in percent: half to each side, the middle
 * ones furthest out. Uneven on purpose. */
const SPOTS: Array<[number, number]> = [[36, 17], [65, 12], [27, 47], [73, 43], [33, 89], [67, 85]];

/** The flame, the open note under it, and the notes linked to it around it. Pressing one
 * puts it in the message. */
function renderAround(body: HTMLElement, around: HomeAround | null | undefined, input: () => HTMLTextAreaElement): void {
	const map = body.createDiv({ cls: "grill-home-around" }).createDiv({ cls: "grill-home-around-in" });
	const notes = around?.notes.slice(0, SPOTS.length) ?? [];
	const lines = map.createSvg("svg", { cls: "grill-home-threads", attr: { viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true" } });
	notes.forEach((n, i) => {
		const [x, y] = SPOTS[i];
		lines.createSvg("line", { attr: { x1: "50", y1: "46", x2: String(x), y2: String(y) } });
		const left = x < 50;
		const b = map.createEl("button", { cls: `grill-home-near ${left ? "is-left" : "is-right"}`, attr: { type: "button", "aria-label": `Add ${n.name} to the message${n.about ? `. ${n.about}` : ""}` } });
		b.createSpan({ text: n.name });
		b.style.top = `${y}%`;
		b.style[left ? "right" : "left"] = `${left ? 100 - x : x}%`;
		b.style.maxWidth = `${left ? x : 100 - x}%`;
		b.onclick = () => {
			const box = input();
			const link = `[[${n.name}]]`;
			if (!box.value.includes(link)) box.value = `${box.value}${box.value && !/\s$/.test(box.value) ? " " : ""}${link} `;
			box.focus();
			box.setSelectionRange(box.value.length, box.value.length);
		};
	});
	const fire = map.createDiv({ cls: "grill-home-fire" });
	const sparks = fire.createDiv({ cls: "grill-home-sparks", attr: { "aria-hidden": "true" } });
	for (let i = 0; i < 4; i++) sparks.createSpan();
	renderGrillFlame(fire);
	if (!around) return;
	const words = map.createDiv({ cls: "grill-home-around-words" });
	words.createDiv({ cls: "grill-home-around-title", text: around.title });
	if (around.line) words.createDiv({ cls: "grill-home-around-line", text: around.line });
}

/** The screen, top to bottom: Grill's name and the way to its other screens, the flame
 * with the open note's neighbours around it, what the record suggests, and the box at the foot, where a chat's box is. One box does both
 * things Grill does: Send asks it something, Test me has it ask you. */
export function renderHome(screen: HTMLElement, d: HomeData): void {
	const head = screen.createDiv({ cls: "grill-home-head" });
	const brand = head.createDiv({ cls: "grill-home-brand" });
	brand.createSpan({ cls: "grill-home-name", text: "Grill" });
	const nav = head.createDiv({ cls: "grill-home-links" });
	for (const [text, run] of [["Chats", d.showChats], ["Progress", d.showProgress], ["Questions", d.showQuestions]] as const) {
		nav.createEl("button", { cls: "grill-home-nav", text, attr: { type: "button" } }).onclick = run;
	}

	const body = screen.createDiv({ cls: "grill-home-body" });
	renderAround(body, d.around, () => input);
	const list = body.createDiv({ cls: "grill-home-suggestions" });
	for (const s of d.suggestions) {
		const row = drawRow(list, s);
		row.onclick = () => {
			list.querySelectorAll("button").forEach((b) => (b.disabled = true));
			s.run();
		};
	}
	if (d.last) {
		const last = d.last;
		drawRow(list, { label: last.title, detail: "Pick up where you left off" }).onclick = () => last.open();
	}

	const box = body.createDiv({ cls: "grill-home-box" });
	let withOpenNote = !!d.openNote;
	if (d.openNote) {
		const chips = box.createDiv({ cls: "grill-home-chips" });
		const chip = chips.createSpan({ cls: "grill-home-chip" });
		chip.createSpan({ text: d.openNote });
		const off = chip.createEl("button", { cls: "grill-home-chip-off", text: "x", attr: { type: "button", "aria-label": `Leave ${d.openNote} out of this message` } });
		off.onclick = () => {
			withOpenNote = false;
			chips.remove();
		};
	}
	const input = box.createEl("textarea", { cls: "grill-home-input", attr: { placeholder: d.placeholder, "aria-label": "Message" } });
	if (d.pick) attachPicker(input, d.pick);
	d.attach?.(input);
	const bar = box.createDiv({ cls: "grill-home-bar" });
	drawPicks(bar.createDiv({ cls: "grill-home-picks" }), d, input);
	const acts = bar.createDiv({ cls: "grill-home-acts" });
	const test = acts.createEl("button", { text: "Test me", cls: "grill-home-test", attr: { type: "button" } });
	const send = acts.createEl("button", { text: "Send", cls: "mod-cta grill-primary-cta grill-home-send", attr: { type: "button" } });
	const status = box.createDiv({ cls: "grill-home-waiting", attr: { role: "status" } });
	const say = (text: string): void => status.setText(text);
	const once = (run: () => void | Promise<void>): void => {
		if (send.disabled) return;
		send.disabled = test.disabled = true;
		screen.addClass("is-waiting");
		const again = (): void => {
			// A message that matched nothing leaves the screen up: let them try again.
			send.disabled = test.disabled = false;
			screen.removeClass("is-waiting");
			say("");
		};
		const started = Date.now();
		// Held a moment even when it is over at once, so a double press is one press.
		void Promise.resolve(run()).finally(() => window.setTimeout(again, Math.max(0, 600 - (Date.now() - started))));
	};
	const go = (): void => once(() => d.send(input.value.trim(), withOpenNote, say));
	send.onclick = go;
	test.onclick = () => once(() => d.test(input.value.trim(), withOpenNote, test, say));
	input.addEventListener("keydown", (e) => {
		if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
			e.preventDefault();
			go();
		}
	});
}

/** One thing to do, as a line in a list: what it is, a fact about it, how much of it.
 * Used by the home screen and the first run. */
export function drawRow(list: HTMLElement, s: Omit<HomeSuggestion, "run">): HTMLButtonElement {
	const row = list.createEl("button", { cls: "grill-home-suggestion", attr: { type: "button" } });
	const words = row.createSpan({ cls: "grill-home-suggestion-words" });
	words.createSpan({ cls: "grill-home-suggestion-label", text: s.label });
	if (s.detail) words.createSpan({ cls: "grill-home-suggestion-detail", text: s.detail });
	if (s.count) row.createSpan({ cls: "grill-home-suggestion-count", text: s.count });
	void s.check?.().then((reason) => {
		if (!reason || !row.isConnected) return;
		row.disabled = true;
		row.createSpan({ cls: "grill-meta grill-home-suggestion-why", text: reason });
	});
	return row;
}

/** The buttons under a message box: what answers, its permission level, its model, and
 * the saved prompts. Drawn on the home screen and under a chat. */
export function drawPicks(
	picks: HTMLElement,
	d: Pick<HomeData, "engine" | "level" | "model" | "prompts">,
	input: HTMLTextAreaElement,
): void {
	const engine = picks.createEl("button", { cls: "grill-home-engine", attr: { type: "button", "aria-label": `Answered by ${d.engine.name}. Change in settings` } });
	engine.createSpan({ cls: "grill-home-engine-dot" });
	engine.createSpan({ text: d.engine.name });
	engine.onclick = () => d.engine.open();
	if (d.level) {
		const level = d.level;
		const b = picks.createEl("button", { cls: "grill-home-engine grill-home-level", text: level.name, attr: { type: "button", "aria-label": `Permission level: ${level.name}. ${level.says}` } });
		b.onclick = () => level.next();
	}
	if (d.model) {
		const model = d.model;
		const b = picks.createEl("button", { cls: "grill-home-engine grill-home-model", attr: { type: "button", "aria-label": `Model: ${model.name}. Change` } });
		b.createSpan({ cls: "grill-home-model-name", text: model.name });
		b.onclick = () => model.open(b);
	}
	if (d.prompts) {
		const prompts = d.prompts;
		const b = picks.createEl("button", { cls: "grill-home-engine", text: "Prompts", attr: { type: "button", "aria-label": "Use a saved prompt" } });
		b.onclick = () =>
			prompts.open(b, (text) => {
				input.value = text;
				input.focus();
				input.setSelectionRange(text.length, text.length);
			});
	}
}
