/** Grill's flame: the one in the arcade banner (docs/hero.svg), pixel for pixel, so the
 * plugin, the README and the site carry the same mark. */
import { addIcon } from "obsidian";

export const GRILL_ICON = "grill-flame";

/** One letter a pixel, dark edge to white-hot core. */
const FLAME = [
	"     a     ",
	"    aba    ",
	"    aba    ",
	"   abbba   ",
	"  abbcbba  ",
	"  abcccba  ",
	" abbcdcbba ",
	" abcdddcba ",
	"abbcdedcbba",
	"abcddeddcba",
	"abccdedccba",
	"abbccdccbba",
	" abbcccbba ",
	"  aabbbaa  ",
];
const FLAME_COLOURS: Record<string, string> = { a: "#b91c00", b: "#ff5a1f", c: "#ffb020", d: "#ffd23f", e: "#fff2b0" };
/** The same flame in one colour, for the ribbon, tabs and menus: solid at the edge and
 * fading to the core, so it stays a flame and still takes the theme's icon colour. */
const FLAME_SHADES: Record<string, number> = { a: 1, b: 1, c: 0.45, d: 0.2, e: 0 };

function flameCells(): Array<{ x: number; y: number; shade: string }> {
	return FLAME.flatMap((row, y) => [...row].flatMap((shade, x) => (shade === " " ? [] : [{ x, y, shade }])));
}

export function registerGrillIcon(): void {
	// Obsidian's icons are drawn on a 100x100 grid; 7 to a pixel fills it.
	const rects = flameCells()
		.filter((c) => FLAME_SHADES[c.shade] > 0)
		.map((c) => `<rect x="${11.5 + c.x * 7}" y="${1 + c.y * 7}" width="7" height="7" fill-opacity="${FLAME_SHADES[c.shade]}"/>`);
	addIcon(GRILL_ICON, `<g fill="currentColor" stroke="none" shape-rendering="crispEdges">${rects.join("")}</g>`);
}

/** The flame in its own colours. Built from real SVG nodes, as `renderFlameIcon` is. */
export function renderGrillFlame(parent: HTMLElement): void {
	const svg = parent.createSvg("svg", {
		cls: "grill-flame",
		attr: { viewBox: "0 0 11 14", "shape-rendering": "crispEdges", "aria-hidden": "true" },
	});
	for (const c of flameCells()) svg.createSvg("rect", { attr: { x: c.x, y: c.y, width: 1, height: 1, fill: FLAME_COLOURS[c.shade] } });
}

/** Grill's own flame silhouette for the verdict badge (7x10, crisp pixel blocks — the
 * same shape-rendering technique used in the plugin's hero art) instead of a generic
 * Lucide circle-check/circle-x, which every other app also uses. One shape for every
 * verdict; only the badge's own text color (.grill-v-correct/partial/incorrect/skipped)
 * differentiates it, via currentColor, so a Style Settings retint still works. */
const FLAME_ICON_CELLS: [number, number][] = [
	[3, 0],
	[3, 1],
	[4, 1],
	[2, 2],
	[3, 2],
	[4, 2],
	[2, 3],
	[3, 3],
	[4, 3],
	[5, 3],
	[1, 4],
	[2, 4],
	[3, 4],
	[4, 4],
	[5, 4],
	[1, 5],
	[2, 5],
	[3, 5],
	[4, 5],
	[5, 5],
	[1, 6],
	[2, 6],
	[3, 6],
	[4, 6],
	[5, 6],
	[6, 6],
	[1, 7],
	[2, 7],
	[3, 7],
	[4, 7],
	[5, 7],
	[2, 8],
	[3, 8],
	[4, 8],
	[5, 8],
	[2, 9],
	[3, 9],
	[4, 9],
];
/** Builds the flame icon as real SVG DOM nodes, not an innerHTML string — Obsidian's
 * plugin review flags raw innerHTML assignment as unsafe even for fully static,
 * hardcoded content like this, so every cell is its own createSvg'd <rect> (Obsidian's
 * own namespace-aware DOM helper, not document.createElementNS). */
export function renderFlameIcon(container: HTMLElement): void {
	const svg = container.createSvg("svg", {
		attr: { viewBox: "0 0 7 10", "shape-rendering": "crispEdges", fill: "currentColor" },
	});
	for (const [x, y] of FLAME_ICON_CELLS) {
		svg.createSvg("rect", { attr: { x, y, width: 1, height: 1 } });
	}
}
