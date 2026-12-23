/**
 * The web for Chat on Grill Cloud and a key of one's own: `fetch_url` reads a page, on
 * any provider; searching is the provider's own (see stream.ts's `webSearch`).
 */
import type { ToolCall, ToolSpec } from "./stream";
import { getChecked, getPlain, isText, Refused, type Need } from "./webfetch";

const PAGE_CHARS = 40_000;

export const FETCH_TOOL: ToolSpec = {
	name: "fetch_url",
	description: "Read a web page by its address (http or https), as plain text. For a page the user names or one a search turned up.",
	input: {
		type: "object",
		properties: { url: { type: "string", description: "The full address, starting with https:// or http://." } },
		required: ["url"],
		additionalProperties: false,
	},
};

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

/** A page's words: scripts, styles and markup gone, blocks on lines of their own. */
export function pageText(html: string): string {
	return html
		.replace(/<(script|style|noscript|svg|head|template)\b[\s\S]*?<\/\1>/gi, " ")
		.replace(/<!--[\s\S]*?-->/g, " ")
		.replace(/<(br|\/p|\/div|\/li|\/tr|\/h[1-6]|\/section|\/article|\/blockquote|\/pre)\b[^>]*>/gi, "\n")
		.replace(/<li\b[^>]*>/gi, "\n- ")
		.replace(/<h([1-6])\b[^>]*>/gi, (_, n: string) => `\n${"#".repeat(Number(n))} `)
		.replace(/<[^>]+>/g, " ")
		.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e: string) => {
			if (e[0] === "#") {
				const code = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
				return Number.isFinite(code) && code > 0 && code < 0x110000 ? String.fromCodePoint(code) : m;
			}
			return ENTITIES[e.toLowerCase()] ?? m;
		})
		.replace(/[ \t\f\v\r]+/g, " ")
		.replace(/ *\n */g, "\n")
		.replace(/\n{3,}/g, "\n\n")
		.trim();
}

/** This computer and the local network: services there (a note server, a router) are
 * not the web, and a page must not be able to send the model to them. This checks an
 * address as written; webfetch.ts also checks what a name leads to. */
export function privateHost(host: string): boolean {
	// A dot at the end changes nothing about where a name leads.
	const h = host.toLowerCase().replace(/^\[|\]$/g, "").replace(/\.+$/, "");
	if (h.includes(":")) {
		// Only 2000::/3 is the public internet; the rest is this computer, the local
		// network or reserved, apart from an IPv4 address written as IPv6 (below).
		// 2002: and 64:ff9b: carry an IPv4 address inside them, and no web page needs them.
		if (!/^::ffff:/.test(h)) return !/^[23][0-9a-f]{3}:/.test(h) || h.startsWith("2002:");
	} else if (!h.includes(".")) {
		// A name with no dot is one on the local network (a router, a NAS).
		return true;
	} else if (/\.(localhost|local|internal|intranet|lan|home|corp|home\.arpa)$/.test(h)) return true;
	// An IPv4 address written as IPv6 (::ffff:7f00:1 is 127.0.0.1).
	const mapped = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(h);
	if (mapped) {
		const hi = parseInt(mapped[1], 16);
		const lo = parseInt(mapped[2], 16);
		return privateHost(`${hi >> 8}.${hi & 255}.${lo >> 8}.${lo & 255}`);
	}
	if (/^::ffff:\d+\.\d+\.\d+\.\d+$/.test(h)) return privateHost(h.slice(7));
	const ip = /^(\d+)\.(\d+)\.(\d+)\.(\d+)$/.exec(h);
	if (!ip) return false;
	const [a, b] = [Number(ip[1]), Number(ip[2])];
	return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127) || (a === 192 && b === 0 && Number(ip[3]) === 0) || (a === 198 && (b === 18 || b === 19)) || a >= 224;
}

export const fetchedUrl = (call: ToolCall): string => (typeof call.input.url === "string" ? call.input.url.trim() : "");

const desktopNeed = (): Need | null => (window as unknown as { require?: Need }).require ?? null;

/** Do what `fetch_url` asks. */
export async function fetchPage(url: string, need: Need | null = desktopNeed()): Promise<{ content: string; failed?: boolean }> {
	let u: URL;
	try {
		u = new URL(url);
	} catch {
		return { content: "That isn't a web address.", failed: true };
	}
	try {
		const r = await (need ? getChecked(u, need) : getPlain(u));
		if (r.status >= 400) return { content: `The page answered with status ${r.status}.`, failed: true };
		if (!isText(r.type)) return { content: `That address is not a page of text (${r.type}).`, failed: true };
		const text = /html|xml/.test(r.type) || /^\s*</.test(r.text) ? pageText(r.text) : r.text;
		return { content: `${r.url.toString()}\n\n${text.length > PAGE_CHARS ? `${text.slice(0, PAGE_CHARS)}\n\n[Cut short: ${text.length - PAGE_CHARS} more characters.]` : text}` };
	} catch (e) {
		if (e instanceof Refused) return { content: e.message, failed: true };
		return { content: `The page could not be read: ${e instanceof Error ? e.message.slice(0, 200) : "unknown error"}`, failed: true };
	}
}
