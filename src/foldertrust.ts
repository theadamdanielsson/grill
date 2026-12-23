/** Whether an agent program may use the setup a vault carries.
 *
 * A folder can hold settings for Claude Code and Codex that start programs as soon as a
 * session opens there: hooks, MCP servers, commands. In a terminal each program asks
 * whether the folder is trusted before it reads them. Started from another app neither
 * asks, so a vault someone else made (a shared pack, a cloned repository) could run
 * anything the moment Chat opened in it. Grill asks instead, and until the answer is yes
 * the program runs with the user's own setup only. */

import { need } from "./wire";

export type SetupOwner = "claude" | "codex";

export interface Files {
	existsSync(p: string): boolean;
	readdirSync(p: string): string[];
	readFileSync(p: string, e: "utf8"): string;
	realpathSync(p: string): string;
}

const trimmed = (p: string): string => p.replace(/[\\/]+$/, "") || p;
const parentOf = (p: string): string => trimmed(p.slice(0, Math.max(p.lastIndexOf("/"), p.lastIndexOf("\\")) + 1));

/** The vault's folder and the ones it is in, up to the home folder and not including it:
 * the setup there is the user's own. */
function foldersUp(base: string, home: string): string[] {
	const out: string[] = [];
	const stop = trimmed(home);
	for (let at = trimmed(base); at && at !== stop; at = parentOf(at)) {
		out.push(at);
		if (parentOf(at) === at) break;
	}
	return out;
}

function real(p: string, fs: Files): string {
	try {
		return fs.realpathSync(p);
	} catch {
		return p;
	}
}

/** What the vault carries for this program, by name; empty when it carries nothing. */
export function vaultSetup(owner: SetupOwner, base: string, home: string, fs: Files): string[] {
	const found = new Set<string>();
	for (const at of foldersUp(real(base, fs), real(home, fs))) {
		const dir = owner === "claude" ? ".claude" : ".codex";
		try {
			if (fs.existsSync(`${at}/${dir}`) && fs.readdirSync(`${at}/${dir}`).some((f) => f !== ".DS_Store")) found.add(dir);
		} catch {
			// There, and it can't be listed: counted, since the program may still read it.
			found.add(dir);
		}
		if (owner === "claude" && fs.existsSync(`${at}/.mcp.json`)) found.add(".mcp.json");
	}
	return [...found];
}

/** Whether the user has already told Claude Code, in a terminal, that it may trust this
 * folder or one it is in. */
export function claudeTrusts(base: string, home: string, fs: Files): boolean {
	try {
		const projects = (JSON.parse(fs.readFileSync(`${home}/.claude.json`, "utf8")) as { projects?: Record<string, { hasTrustDialogAccepted?: unknown }> }).projects ?? {};
		const places = new Set([...foldersUp(base, home), ...foldersUp(real(base, fs), real(home, fs))].map((p) => p.replace(/\\/g, "/")));
		return Object.entries(projects).some(([at, p]) => p?.hasTrustDialogAccepted === true && places.has(trimmed(at.replace(/\\/g, "/"))));
	} catch {
		return false;
	}
}

/** Whether Codex has an answer of its own on file for this folder. If it has, that
 * stands, either way. */
export function codexDecided(base: string, home: string, fs: Files, codexHome = `${home}/.codex`): boolean {
	try {
		const config = fs.readFileSync(`${codexHome}/config.toml`, "utf8");
		return [base, real(base, fs)].some((p) => config.includes(`[projects.${JSON.stringify(p)}]`) || config.includes(`[projects.'${p}']`));
	} catch {
		return false;
	}
}

/** What there is to ask about before this program runs here: the names of what the vault
 * carries, or nothing when there is nothing or the program has its answer already. */
export function setupToAsk(owner: SetupOwner, base: string): string[] {
	const req = need();
	if (!req) return [];
	const fs = req("fs") as Files;
	const home = (req("os") as { homedir(): string }).homedir();
	const found = vaultSetup(owner, base, home, fs);
	if (!found.length) return [];
	const decided = owner === "claude" ? claudeTrusts(base, home, fs) : codexDecided(base, home, fs, codexHomeOf(req, home));
	return decided ? [] : found;
}

function codexHomeOf(req: (name: string) => unknown, home: string): string {
	return (req("process") as { env: Record<string, string | undefined> }).env.CODEX_HOME || `${home}/.codex`;
}

/** The trust to start a Codex conversation with, or null to leave Codex's own answer.
 * Without one, Codex writes down for good that the folder is trusted the first time it
 * is started with leave to edit there. This holds for the conversation only, and is worked
 * out again each turn, so setup that turns up in the vault later is asked about then.
 * Not trusted, Codex also leaves out the vault's AGENTS.md, so a vault with no setup in
 * it is not marked so. */
export function codexTrust(base: string, allowed: boolean): Record<string, unknown> | null {
	const req = need();
	if (!req) return null;
	const fs = req("fs") as Files;
	const home = (req("os") as { homedir(): string }).homedir();
	if (codexDecided(base, home, fs, codexHomeOf(req, home))) return null;
	const trust_level = allowed ? "trusted" : "untrusted";
	return { projects: Object.fromEntries([...new Set([base, real(base, fs)])].map((p) => [p, { trust_level }])) };
}
