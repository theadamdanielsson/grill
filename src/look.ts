/** How Grill looks. "obsidian" takes the colours and type of whatever theme is on;
 * "arcade" is the cabinet from the banner. Both have a light and a dark version, which
 * follow Obsidian's.
 *
 * The look is one class on the body, not on the pane, so what Grill draws outside it
 * (pop-ups, the inline editor, settings) follows too. */

export const LOOKS = ["obsidian", "arcade"] as const;
export type Look = (typeof LOOKS)[number];

export const LOOK_NAMES: Record<Look, string> = { obsidian: "Match Obsidian", arcade: "Arcade" };

const ARCADE = "grill-arcade";

export function applyLook(doc: Document, look: Look): void {
	doc.body.classList.toggle(ARCADE, look === "arcade");
}
