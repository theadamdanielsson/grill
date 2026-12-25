import test from "node:test";
import assert from "node:assert/strict";
import { readAll } from "../src/readnotes";

const later = (ms: number, text: string): Promise<string> => new Promise((ok) => setTimeout(() => ok(text), ms));

test("every note is read, in order, with a count as they come", async () => {
	const seen: string[] = [];
	const got = await readAll([3, 1, 2], (n) => later(n * 5, `note ${n}`), (done, total) => seen.push(`${done} of ${total}`));
	assert.deepEqual(got, ["note 3", "note 1", "note 2"]);
	assert.deepEqual(seen, ["1 of 3", "2 of 3", "3 of 3"]);
});

test("notes still being fetched when time runs out are left out, and no more are asked for", async () => {
	let asked = 0;
	const files = Array.from({ length: 100 }, (_, i) => i);
	const got = await readAll(files, (n) => (asked++, n < 3 ? later(1, "here") : later(400, "late")), undefined, 60);
	assert.deepEqual(got.slice(0, 4), ["here", "here", "here", null]);
	const then = asked;
	await later(450, "");
	assert.equal(asked, then);
	assert.ok(asked < 12, `${asked} asked for`);
	assert.equal(got[3], null);
});

test("a note that can't be read doesn't stop the rest", async () => {
	assert.deepEqual(await readAll(["a", "b"], (n) => (n === "a" ? Promise.reject(new Error("gone")) : later(1, n))), [null, "b"]);
});
