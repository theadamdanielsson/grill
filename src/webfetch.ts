/**
 * Reading a page for `fetch_url` (web.ts) without being led to this computer or its
 * local network. On desktop every step is checked: each redirect, and each address a
 * name leads to, with the connection made to the very address that was checked.
 */
import { requestUrl } from "obsidian";
import { privateHost } from "./web";

const NOT_READ = "Addresses on this computer or its local network are not read.";
const ACCEPT = "text/html,text/plain,application/json;q=0.9,*/*;q=0.5";
/** Many sites refuse a request that names no program at all. */
const AGENT = "Mozilla/5.0 (compatible)";
const MOST_REDIRECTS = 5;
const MOST_BYTES = 5 * 1024 * 1024;
const PAGE_MS = 30_000;

export interface Page {
	status: number;
	type: string;
	text: string;
	/** The address that answered, after any redirects. */
	url: URL;
}

/** Why a page is not read, in words for the model. */
export class Refused extends Error {}

export type Need = (m: string) => unknown;
type Address = { address: string; family: number };
type Found = (e: Error | null, address?: string | Address[], family?: number) => void;
interface Stream {
	on(e: "data", h: (b: Uint8Array) => void): void;
	on(e: "end", h: () => void): void;
	on(e: "error", h: (e: Error) => void): void;
	pipe<T>(to: T): T;
}
interface Answer extends Stream {
	statusCode?: number;
	headers: Record<string, string | string[] | undefined>;
}
interface Sent {
	on(e: "error", h: (e: Error) => void): void;
	end(): void;
	destroy(e?: Error): void;
}
interface Http {
	request(u: URL, o: object, h: (r: Answer) => void): Sent;
}
interface Dns {
	lookup(host: string, o: object, h: (e: Error | null, found: Address[]) => void): void;
}

/** `privateHost` for an address the computer's name lookup gave. Two kinds are ordinary
 * there though no page would be written with them: 198.18.x.x, which some proxy programs
 * give every name, and 64:ff9b::, an IPv4 address as an IPv6-only network passes it on. */
export function resolvedPrivate(address: string): boolean {
	if (/^198\.1[89]\./.test(address)) return false;
	const nat = /^64:ff9b::([0-9a-f]{1,4}):([0-9a-f]{1,4})$/i.exec(address);
	return privateHost(nat ? `::ffff:${nat[1]}:${nat[2]}` : address);
}

export const isText = (type: string): boolean => !type || /text|json|xml|javascript/.test(type);

function check(u: URL): void {
	if (u.protocol !== "https:" && u.protocol !== "http:") throw new Refused("Only http and https addresses can be read.");
	if (privateHost(u.hostname)) throw new Refused(NOT_READ);
}

function decoded(parts: Uint8Array[], size: number, type: string): string {
	const bytes = new Uint8Array(size);
	let at = 0;
	for (const p of parts) {
		bytes.set(p, at);
		at += p.length;
	}
	const named = /charset=["']?([\w-]+)/.exec(type) ?? /<meta[^>]+charset=["']?([\w-]+)/i.exec(new TextDecoder("latin1").decode(bytes.subarray(0, 2048)));
	try {
		return new TextDecoder(named?.[1] ?? "utf-8").decode(bytes);
	} catch {
		// A charset nobody knows.
		return new TextDecoder().decode(bytes);
	}
}

/** One request, without following a redirect. */
function getOnce(u: URL, need: Need, sent: (r: Sent) => void): Promise<Page & { location: string }> {
	return new Promise((resolve, reject) => {
		const lookup = (host: string, o: { all?: boolean }, done: Found): void =>
			(need("dns") as Dns).lookup(host, { ...o, all: true }, (e, found) => {
				if (e) done(e);
				else if (!found.length || found.some((a) => resolvedPrivate(a.address))) done(new Refused(NOT_READ));
				else if (o.all) done(null, found);
				else done(null, found[0].address, found[0].family);
			});
		const headers = { accept: ACCEPT, "accept-encoding": "gzip, deflate, br", "user-agent": AGENT };
		// No shared agent: a connection another plugin left open was never checked.
		const req = (need(u.protocol === "https:" ? "https" : "http") as Http).request(u, { method: "GET", headers, lookup, agent: false }, (r) => {
			const head = (k: string): string => [r.headers[k] ?? ""].flat()[0] ?? "";
			const status = r.statusCode ?? 0;
			const type = head("content-type").toLowerCase();
			const page = { status, type, url: u, location: status >= 300 && status < 400 ? head("location") : "" };
			r.on("error", reject);
			if (page.location || status >= 400 || !isText(type)) {
				resolve({ ...page, text: "" });
				req.destroy();
				return;
			}
			const zlib = need("zlib") as Record<"createGunzip" | "createInflate" | "createBrotliDecompress", () => Stream>;
			const packed = head("content-encoding").toLowerCase();
			const body: Stream =
				packed === "gzip" || packed === "x-gzip" ? r.pipe(zlib.createGunzip()) : packed === "deflate" ? r.pipe(zlib.createInflate()) : packed === "br" ? r.pipe(zlib.createBrotliDecompress()) : r;
			const parts: Uint8Array[] = [];
			let size = 0;
			const finish = (): void => resolve({ ...page, text: decoded(parts, size, type) });
			body.on("data", (b) => {
				if (size >= MOST_BYTES) return;
				const part = b.subarray(0, MOST_BYTES - size);
				parts.push(part);
				size += part.length;
				if (size < MOST_BYTES) return;
				finish();
				req.destroy();
			});
			body.on("end", finish);
			body.on("error", reject);
		});
		sent(req);
		req.on("error", reject);
		req.end();
	});
}

/** Desktop. `need` is Node's `require`. */
export async function getChecked(first: URL, need: Need): Promise<Page> {
	const late = new Error("It took too long to answer.");
	let current: Sent | null = null;
	let over = false;
	const timer = window.setTimeout(() => {
		over = true;
		current?.destroy(late);
	}, PAGE_MS);
	try {
		let u = first;
		for (let n = 0; n <= MOST_REDIRECTS; n++) {
			if (over) throw late;
			check(u);
			const page = await getOnce(u, need, (r) => (current = r));
			if (!page.location) return page;
			u = new URL(page.location, u);
		}
		throw new Refused("The address redirects too many times.");
	} finally {
		window.clearTimeout(timer);
	}
}

/** On a phone only Obsidian's own request can read another site. It follows redirects
 * without saying so, so there the address is checked as written and no further. */
export async function getPlain(u: URL): Promise<Page> {
	check(u);
	const r = await requestUrl({ url: u.toString(), method: "GET", headers: { accept: ACCEPT }, throw: false });
	const type = (r.headers["content-type"] ?? r.headers["Content-Type"] ?? "").toLowerCase();
	return { status: r.status, type, text: r.status < 400 && isText(type) ? r.text : "", url: u };
}
