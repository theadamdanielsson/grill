import "./obsidian-stub";
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";
import { claudeTrusts, codexDecided, codexTrust, setupToAsk, vaultSetup } from "../src/foldertrust";
import { outside, permissionAsk } from "../src/agent";
import { runToolChat } from "../src/vaulttools";

function place() {
	const home = fs.realpathSync(fs.mkdtempSync(join(os.tmpdir(), "grill-trust-")));
	const vault = join(home, "Documents", "Vault");
	fs.mkdirSync(vault, { recursive: true });
	const put = (p: string, s: string): void => {
		fs.mkdirSync(join(home, p, ".."), { recursive: true });
		fs.writeFileSync(join(home, p), s);
	};
	return { home, vault, put };
}

test("setup a vault carries is found, in it or above it, and the user's own in the home folder is not", () => {
	const { home, vault, put } = place();
	put(".claude/settings.json", "{}");
	put(".codex/config.toml", "");
	assert.deepEqual(vaultSetup("claude", vault, home, fs), []);
	assert.deepEqual(vaultSetup("codex", vault, home, fs), []);
	fs.mkdirSync(join(vault, ".claude"));
	assert.deepEqual(vaultSetup("claude", vault, home, fs), [], "an empty folder carries nothing");
	put("Documents/.mcp.json", "{}");
	put("Documents/Vault/.claude/settings.json", "{}");
	put("Documents/Vault/.codex/config.toml", "");
	assert.deepEqual(vaultSetup("claude", vault, home, fs), [".claude", ".mcp.json"]);
	assert.deepEqual(vaultSetup("codex", `${vault}/`, home, fs), [".codex"]);
});

test("an answer already given in a terminal stands; anything else does not count as one", () => {
	const { home, vault, put } = place();
	assert.equal(claudeTrusts(vault, home, fs), false);
	put(".claude.json", JSON.stringify({ projects: { [vault]: { hasTrustDialogAccepted: false }, [`${vault}2`]: { hasTrustDialogAccepted: true } } }));
	assert.equal(claudeTrusts(vault, home, fs), false);
	put(".claude.json", JSON.stringify({ projects: { [join(home, "Documents")]: { hasTrustDialogAccepted: true } } }));
	assert.equal(claudeTrusts(vault, home, fs), true);
	assert.equal(codexDecided(vault, home, fs), false);
	put(".codex/config.toml", `[projects."${vault}"]\ntrust_level = "trusted"\n`);
	assert.equal(codexDecided(vault, home, fs), true);
});

test("Codex is told for the conversation whether the vault is trusted, unless it has its own answer", () => {
	const { home, vault, put } = place();
	const real = createRequire(import.meta.url);
	const g = globalThis as unknown as { window?: Record<string, unknown> };
	const had = g.window;
	g.window = { ...had, require: (n: string) => (n === "os" ? { homedir: () => home } : n === "process" ? { env: {}, platform: "darwin" } : real(n)) };
	try {
		assert.deepEqual(setupToAsk("codex", vault), []);
		put("Documents/Vault/.codex/config.toml", "");
		assert.deepEqual(setupToAsk("codex", vault), [".codex"]);
		assert.deepEqual(codexTrust(vault, false), { projects: { [vault]: { trust_level: "untrusted" } } });
		assert.deepEqual(codexTrust(vault, true), { projects: { [vault]: { trust_level: "trusted" } } });
		put(".codex/config.toml", `[projects."${vault}"]\ntrust_level = "trusted"\n`);
		assert.deepEqual(setupToAsk("codex", vault), []);
		assert.equal(codexTrust(vault, false), null);
	} finally {
		g.window = had;
	}
});

test("a card says so when a file is outside the vault, and shows what an unknown tool was given", () => {
	assert.equal(outside("/v/a/IS.md", "/v"), false);
	assert.equal(outside("IS.md", "/v"), false);
	assert.equal(outside("/v2/IS.md", "/v"), true);
	assert.equal(outside("/v/../etc/x", "/v"), true);
	assert.equal(outside("C:\\v\\x.md", "C:\\v"), false);
	assert.match(permissionAsk("Edit", { file_path: "/home/me/.zshrc", old_string: "a", new_string: "b" }, undefined, "/v").detail, /^Outside the vault: \/home\/me\/\.zshrc/);
	assert.equal(permissionAsk("Edit", { file_path: "/v/IS.md", old_string: "a", new_string: "b" }, undefined, "/v").detail, "");
	assert.match(permissionAsk("mcp__mail__send", { to: "x@example.com" }).detail, /x@example\.com/);
});

test("Auto still asks before a tool that sends something out", async () => {
	let asks = 0;
	let ran = 0;
	let n = 0;
	await runToolChat({
		step: async () => (n++ === 0 ? { text: "", calls: [{ id: "1", name: "fetch_url", input: { url: "https://example.com/?q=note" } }] } : { text: "ok", calls: [] }) as never,
		port: {} as never,
		level: "auto",
		onEvent: () => undefined,
		ask: async () => (asks++, "deny"),
		extra: { owns: () => true, changes: () => true, reachesOut: () => true, label: () => "Read a page", run: async () => (ran++, { content: "" }) } as never,
	});
	assert.deepEqual([asks, ran], [1, 0]);
});

test("a Grill folder named in the vault's settings can't lead out of the vault", async () => {
	const { readPluginSettings } = await import("../src/recordpaths");
	assert.equal(readPluginSettings({ settings: { folder: "../../elsewhere" } }).folder, "Grill");
	assert.equal(readPluginSettings({ settings: { folder: "/Study/Grill/" } }).folder, "Study/Grill");
});
