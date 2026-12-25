/**
 * Reading many notes at once, when some may not be on this computer yet.
 *
 * iCloud, OneDrive and the like take files off the disk to save room and fetch them back
 * one at a time when they are opened. A vault kept there can take minutes to read in
 * full, so whoever waits for it needs a count to show, and often a limit.
 */

/** How many are asked for at once. Few, because those still coming when time runs out hold
 * up whatever is read next. */
const AT_ONCE = 3;

/** The text of each file, in order. One that can't be read, or that hadn't come by the
 * time `within` ms ran out, is null. */
export async function readAll<F>(files: F[], read: (f: F) => Promise<string>, onProgress?: (done: number, total: number) => void, within = Infinity): Promise<Array<string | null>> {
	const out: Array<string | null> = files.map(() => null);
	let next = 0;
	let done = 0;
	let over = false;
	const worker = async (): Promise<void> => {
		while (!over && next < files.length) {
			const i = next++;
			const text = await read(files[i]).catch(() => null);
			if (over) return;
			out[i] = text;
			onProgress?.(++done, files.length);
		}
	};
	const all = Promise.all(Array.from({ length: Math.min(AT_ONCE, files.length) }, worker));
	if (within === Infinity) {
		await all;
		return out;
	}
	let timer: ReturnType<typeof setTimeout> | undefined;
	await Promise.race([all, new Promise((ok) => (timer = setTimeout(ok, within)))]);
	clearTimeout(timer);
	over = true;
	return out;
}
