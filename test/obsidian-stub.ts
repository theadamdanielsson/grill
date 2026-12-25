/** Minimal stand-in for the `obsidian` module, which only exists inside the app.
 * Tests bundle src/ with esbuild aliasing `obsidian` to this file (see run.mjs).
 * Elements are Proxies that accept the calls a real element takes (DOM methods and
 * Obsidian's additions to them), so view code that renders can run headless; tests
 * assert on state and on the store calls, not on the DOM. A call no element has fails
 * here, as it would in Obsidian. */

type Anyish = Record<string | symbol, unknown>;

/** What an element in Obsidian can be asked to do: the DOM's methods and Obsidian's
 * own (createDiv, setText, empty and the rest). */
const ELEMENT_METHODS = new Set(
	(
		"createDiv createEl createSpan createSvg createFragment empty addClass addClasses removeClass removeClasses toggleClass hasClass " +
		"setText appendText setAttr setAttrs getAttr setCssStyles setCssProps show hide toggle toggleVisibility isShown onClickEvent " +
		"detach find findAll findAllSelf querySelector querySelectorAll appendChild append prepend remove replaceWith replaceChildren insertBefore " +
		"insertAdjacentElement insertAdjacentText setAttribute removeAttribute getAttribute hasAttribute toggleAttribute addEventListener removeEventListener " +
		"dispatchEvent focus blur click scrollIntoView scrollTo closest contains matches getBoundingClientRect cloneNode setChildrenInPlace instanceOf " +
		"on off trigger select setSelectionRange animate requestFullscreen"
	).split(" "),
);

export function fakeEl(): any {
	const target: Anyish = { style: {}, children: [] };
	return new Proxy(target, {
		get(t, prop) {
			if (prop in t) return t[prop];
			// Never look like a promise, or `await el` would hang.
			if (prop === "then" || typeof prop === "symbol") return undefined;
			if (prop === "isConnected") return true;
			if (!ELEMENT_METHODS.has(prop)) throw new Error(`An element has no ${String(prop)}`);
			return () => fakeEl();
		},
		set(t, prop, value) {
			t[prop] = value;
			return true;
		},
	});
}

const g = globalThis as unknown as Anyish;
if (!g.window) g.window = globalThis;
if (!g.document) g.document = { visibilityState: "visible", createElement: () => fakeEl(), body: { classList: { toggle: () => false } } };
g.createFragment = (fn?: (f: unknown) => void) => {
	const f = fakeEl();
	fn?.(f);
	return f;
};

/** Every Notice shown, newest last. Tests read and reset this. */
export const notices: string[] = [];
export class Notice {
	constructor(message: unknown) {
		notices.push(typeof message === "string" ? message : "[fragment]");
	}
	hide(): void {}
	setMessage(): this {
		return this;
	}
}

export const Platform = { isMobile: false, isDesktop: true, isDesktopApp: true };

export class TFile {
	path = "";
	name = "";
	basename = "";
	extension = "md";
	stat = { mtime: 0, size: 0, ctime: 0 };
	constructor(path = "") {
		this.path = path;
		this.name = path.split("/").pop() ?? path;
		const dot = this.name.lastIndexOf(".");
		this.basename = dot === -1 ? this.name : this.name.slice(0, dot);
		this.extension = dot === -1 ? "" : this.name.slice(dot + 1);
	}
}
export class TFolder {
	path = "";
	children: unknown[] = [];
}
export class App {}
export class WorkspaceLeaf {}

export class ItemView {
	app: any;
	leaf: any;
	contentEl: any = fakeEl();
	containerEl: any = fakeEl();
	constructor(leaf: any) {
		this.leaf = leaf;
		this.app = leaf?.app;
	}
	registerDomEvent(): void {}
	registerEvent(): void {}
	registerInterval(): number {
		return 0;
	}
	register(): void {}
}

export class Plugin {
	app: any;
	manifest: any = { id: "grill" };
	// What onload registers: accepted and ignored.
	addCommand(..._: unknown[]): any { return fakeEl(); }
	registerView(..._: unknown[]): any { return fakeEl(); }
	addRibbonIcon(..._: unknown[]): any { return fakeEl(); }
	addStatusBarItem(): any { return fakeEl(); }
	registerEvent(..._: unknown[]): any { return fakeEl(); }
	registerInterval(..._: unknown[]): any { return fakeEl(); }
	registerDomEvent(..._: unknown[]): any { return fakeEl(); }
	registerMarkdownCodeBlockProcessor(..._: unknown[]): any { return fakeEl(); }
	registerObsidianProtocolHandler(..._: unknown[]): any { return fakeEl(); }
	registerEditorExtension(..._: unknown[]): any { return fakeEl(); }
	registerExtensions(..._: unknown[]): any { return fakeEl(); }
	register(..._: unknown[]): any { return fakeEl(); }
}
export class PluginSettingTab {
	app: any;
	containerEl: any = fakeEl();
	hide(): void {}
	constructor(app: any) {
		this.app = app;
	}
}
/** Like fakeEl, but properties are fakes too (el.descEl.toggleClass(...) works), and
 * explicit fields win. Stands in for components, rows, or the whole app. */
export function deepFake(fields: Record<string, unknown> = {}): any {
	return new Proxy(function () {}, {
		get(_t, prop) {
			if (prop in fields) return fields[prop as string];
			if (prop === "then" || typeof prop === "symbol") return undefined;
			return (fields[prop as string] = deepFake());
		},
		set(_t, prop, value) {
			fields[prop as string] = value;
			return true;
		},
		has: (_t, prop) => prop in fields,
		apply: () => deepFake(),
	});
}

/** Name of every Setting row built, newest last. Tests read and reset this. */
export const settingNames: string[] = [];
/** A row that records its name and really runs the add* callbacks, so the code
 * inside them is exercised. */
export function fakeSetting(): any {
	const row: any = deepFake();
	row.setName = (n: unknown) => {
		if (typeof n === "string") settingNames.push(n);
		return row;
	};
	for (const m of ["setDesc", "setHeading", "setClass", "setTooltip", "setDisabled"]) row[m] = () => row;
	for (const m of ["addDropdown", "addText", "addToggle", "addSlider", "addButton", "addExtraButton", "addTextArea"])
		row[m] = (cb: (c: unknown) => unknown) => {
			cb(deepFake());
			return row;
		};
	return row;
}
export class Setting {
	constructor() {
		return fakeSetting();
	}
}
export class Modal {
	app: any;
	contentEl: any = fakeEl();
	modalEl: any = fakeEl();
	constructor(app?: any) {
		this.app = app;
	}
	open(): void {
		(this as any).onOpen?.();
	}
	close(): void {
		(this as any).onClose?.();
	}
}

export class FuzzySuggestModal extends Modal {
	setPlaceholder(): void {}
}
export class Menu {
	addItem(build: (item: any) => void): this {
		build(deepFake());
		return this;
	}
	showAtPosition(): void {}
}
export const MarkdownRenderer = { render: async () => undefined, renderMarkdown: async () => undefined };
export function setIcon(): void {}
export function normalizePath(p: string): string {
	return p.replace(/\/+/g, "/").replace(/^\/|\/$/g, "");
}
export function getAllTags(): string[] {
	return [];
}
export async function loadPdfJs(): Promise<unknown> {
	throw new Error("pdf.js is not available in tests");
}

export type RequestUrlParam = { url: string; method?: string; body?: string; headers?: Record<string, string>; throw?: boolean };
export type RequestUrlResponse = { status: number; json: unknown; text: string };
/** Tests replace this to script network responses. */
export const net: { handler: (req: RequestUrlParam) => Promise<RequestUrlResponse> } = {
	handler: async () => {
		throw new Error("no network in tests");
	},
};
/** As Obsidian's: a status of 400 or more throws, unless the request said `throw: false`. */
export async function requestUrl(req: RequestUrlParam): Promise<RequestUrlResponse> {
	const r = await net.handler(req);
	if (req.throw !== false && r.status >= 400) throw Object.assign(new Error(`Request failed, status ${r.status}`), { status: r.status });
	return r;
}

export async function loadMermaid(): Promise<unknown> {
	return {};
}
export function addIcon(_id: string, _svg: string): void {}
