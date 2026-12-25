import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { applyLook } from "../src/look";
import { readSettings } from "../src/settings";

test("Grill matches Obsidian unless Arcade was picked", () => {
	assert.equal(readSettings({}).look, "obsidian");
	assert.equal(readSettings({ look: "arcade" }).look, "arcade");
	assert.equal(readSettings({ look: "neon" }).look, "obsidian");
});

test("picking a look puts its class on the page, and going back takes it off", () => {
	const classes = new Set<string>();
	const classList = { toggle: (c: string, on: boolean) => void (on ? classes.add(c) : classes.delete(c)) };
	const doc = { body: { classList } } as unknown as Document;
	applyLook(doc, "arcade");
	assert.deepEqual([...classes], ["grill-arcade"]);
	applyLook(doc, "obsidian");
	assert.deepEqual([...classes], []);
});

test("the pixel font and the cabinet's lamps stay in the arcade look", () => {
	const css = readFileSync("styles.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
	for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
		if (selector.includes("@font-face") || selector.includes("grill-arcade)")) continue;
		assert.doesNotMatch(body, /"Grill Pixel"/, selector.trim());
	}
});
