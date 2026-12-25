/** Session scope: let the start screen restrict a session to a folder, a tag,
 * or the current note, not just the whole vault. Kept deliberately single-axis
 * (pick one) so the control stays a single dropdown rather than a query builder.
 */

import { TFile } from "obsidian";
import { ConceptMap, conceptTested, dueNotes } from "./concepts";

/** Every folder that contains at least one eligible note, ancestors included,
 * sorted by path. Selecting an ancestor scopes to all its descendants. */
export function listFolders(eligible: TFile[]): string[] {
	const set = new Set<string>();
	for (const f of eligible) {
		const parts = f.path.split("/");
		parts.pop(); // drop the filename
		let acc = "";
		for (const p of parts) {
			acc = acc ? `${acc}/${p}` : p;
			set.add(acc);
		}
	}
	return [...set].sort((a, b) => a.localeCompare(b));
}

/** Basenames that belong to more than one eligible file (Obsidian allows the same
 * filename in different folders). Grill's mastery/concepts persistence and its
 * whole file-resolution layer (this module, links.ts, main.ts's due-count/exclusion
 * checks) identify a note by basename, matching the mastery map — so two files
 * sharing one silently share one scheduling/progress record too, and whichever file
 * a given lookup resolves to isn't guaranteed stable. Not a fix for that (it'd mean
 * migrating the whole persisted schema to full paths); this just makes the situation
 * detectable so it can be surfaced instead of failing silently. */
export function duplicateBasenames(files: TFile[]): string[] {
	const seen = new Set<string>();
	const dupes = new Set<string>();
	for (const f of files) {
		if (seen.has(f.basename)) dupes.add(f.basename);
		else seen.add(f.basename);
	}
	return [...dupes].sort((a, b) => a.localeCompare(b));
}

/** Notes with at least one currently-due, tested concept — live from concept data
 * (see `dueNotes` in concepts.ts), not the note-level mastery.dueAt rollup cache,
 * which only refreshes when a note is next answered and can otherwise undercount. */
export function dueFiles(eligible: TFile[], concepts: ConceptMap, now = new Date()): TFile[] {
	const due = dueNotes(concepts, () => true, now);
	return eligible.filter((f) => due.has(f.basename));
}

/** Notes with not one tested concept — live from concept data, same "derive from the
 * ground truth" pattern as `dueFiles` above, not the note-level `mastery.aggStatus`
 * cache: that cache can drift stale (see renderMap's repair pass in view.ts, which
 * found 14 real notes wrongly still reading "untested"), so a second, permanent scope
 * category built on it would just reproduce the same class of bug it exists to avoid. */
/** `untestable`: basenames already confirmed to have nothing Grill can quiz at all
 * (no extractable text structure, and — unless image occlusion is on — nothing else),
 * so they're excluded here rather than counted as a testable backlog. See view.ts's
 * renderStart, which computes this asynchronously (it needs each note's actual text,
 * not just its mastery record) and re-resolves this scope once that's ready. */
export function untestedFiles(eligible: TFile[], concepts: ConceptMap, untestable: Set<string> = new Set()): TFile[] {
	const tested = new Set<string>();
	for (const cm of Object.values(concepts)) if (conceptTested(cm)) tested.add(cm.note);
	return eligible.filter((f) => !tested.has(f.basename) && !untestable.has(f.basename));
}

const norm = (s: string): string => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

/** Words in a typed request that say what to do, not what on. */
const FILLER = new Set(
	(
		"a an the my me i we you it its is are be this that these those of in on at to for from with about and or " +
		"please can could would will want wanna like lets let do just only some all any every everything anything something whatever " +
		"test tests tested grill grilled quiz quizzed ask asked question questions note notes stuff material " +
		"give get make start run study revise review practice practise go know what " +
		"tell show explain teach help " +
		"new fresh another again more random"
	).split(" "),
);

/** The words of a typed request that name what to test: "test me on my lecture 3 notes"
 * is "lecture" and "3". None means nothing was named, and Grill picks. */
export function askedWords(text: string): string[] {
	return norm(text)
		.split(" ")
		.filter((w) => w && !FILLER.has(w));
}

/** A word without its plural ending, so "deflators" finds "deflator" and back. */
const stem = (w: string): string => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);
const isNumber = (w: string): boolean => /^\d+$/.test(w);

/** Does a typed word name this word of a path? The same word, its plural or singular,
 * or its start ("thermo" for "thermodynamics"). Numbers match as numbers, so "3" is
 * "03" and never "13" or "2023". */
function names(asked: string, word: string): boolean {
	if (isNumber(asked)) return isNumber(word) && Number(asked) === Number(word);
	if (asked === word || stem(asked) === stem(word)) return true;
	return asked.length >= 3 && word.startsWith(asked);
}

/** What a typed request to be tested is about: a folder or the notes whose names it
 * mentions. Plain matching on names, no model: "test me on chapter 2" finds the folder
 * "Chapter 2", "gdp deflator" finds the note, "my lecture 3 notes" finds "Lecture 3".
 * Null when nothing matches. */
export function matchScope(text: string, eligible: TFile[]): { files: TFile[]; name: string } | null {
	const want = norm(text).replace(/^(please )?((test|grill|quiz|ask) me|questions?) (on|about) /, "").replace(/^(on|about) /, "").trim();
	if (!want) return null;
	const folders = listFolders(eligible);
	const inFolder = (path: string): TFile[] => eligible.filter((f) => f.path.startsWith(`${path}/`));
	const leaf = (path: string): string => norm(path.split("/").pop() ?? path);
	// A folder named exactly that, then a note named exactly that, then the nearest
	// thing: notes or folders whose name contains what was typed.
	const folder = folders.find((p) => leaf(p) === want) ?? folders.find((p) => norm(p) === want);
	if (folder) return { files: inFolder(folder), name: folder.split("/").pop() ?? folder };
	const exact = eligible.filter((f) => norm(f.basename) === want);
	if (exact.length) return { files: exact, name: exact[0].basename };
	const notes = eligible.filter((f) => norm(f.basename).includes(want));
	if (notes.length) return { files: notes, name: notes.length === 1 ? notes[0].basename : `${notes.length} notes matching "${text.trim()}"` };
	const loose = folders.find((p) => leaf(p).includes(want));
	if (loose) return { files: inFolder(loose), name: loose.split("/").pop() ?? loose };
	// Said the way people say it, not the way it is filed: the words that name something,
	// in any order, each found in the note's name or the folders it is in. Every word has
	// to be there: "prospect theory" is not the note "Game theory".
	const asked = askedWords(text);
	if (!asked.length) return null;
	const byWords = eligible.filter((f) => {
		const words = norm(f.path.replace(/\.md$/, "")).split(" ");
		return asked.every((a) => words.some((w) => names(a, w)));
	});
	if (byWords.length) return { files: byWords, name: byWords.length === 1 ? byWords[0].basename : `${byWords.length} notes matching "${text.trim()}"` };
	return null;
}

/** When no name matches: the notes that talk about what was typed. Every word asked for
 * has to be in the note (its text, its name or its folders), and the notes that say it
 * most come first. No model. Empty when no note has them all. */
export function matchContent(text: string, notes: Array<{ file: TFile; text: string }>, max = 5): TFile[] {
	const asked = askedWords(text);
	if (!asked.length) return [];
	const count = (hay: string, word: string): number => {
		// Short words and numbers as whole words; longer ones as the start of a word, which
		// takes in plurals and endings. Writing with no spaces between words: anywhere.
		const whole = word.length < 3 || isNumber(word);
		const spaced = /^[\p{Script=Latin}\p{N}\p{Script=Cyrillic}\p{Script=Greek}]+$/u.test(word);
		const needle = spaced ? ` ${word}${whole ? " " : ""}` : word;
		return hay.split(needle).length - 1;
	};
	const scored: Array<{ file: TFile; score: number }> = [];
	for (const n of notes) {
		const where = ` ${norm(n.file.path.replace(/\.md$/, ""))} `;
		const body = ` ${norm(n.text)} `;
		let score = 0;
		let all = true;
		for (const a of asked) {
			const inName = Math.max(count(where, a), count(where, stem(a)));
			const inBody = Math.max(count(body, a), count(body, stem(a)));
			if (!inName && !inBody) {
				all = false;
				break;
			}
			// A mention in the name says more than one in passing; a long note that repeats
			// a word many times is not that many times more about it.
			score += (inName ? 5 : 0) + Math.min(inBody, 10);
		}
		if (all) scored.push({ file: n.file, score });
	}
	if (!scored.length) return [];
	scored.sort((a, b) => b.score - a.score);
	// A note that says it once beside one that is about it would only water the test down.
	const floor = scored[0].score / 4;
	return scored.filter((s) => s.score >= floor).slice(0, max).map((s) => s.file);
}
