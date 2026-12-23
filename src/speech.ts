/** Where a natural read-aloud voice comes from: Grill Cloud, or OpenAI with the user's own
 * key. Each gives the audio of some text, or throws with a sentence fit to show. */

import { requestUrl } from "obsidian";
import { cloudSpeech, type CloudHeard } from "./cloud";
import { API_BASE } from "./providers";
import { readOver, VOICE_MODEL, VoiceError } from "./voice";

export type SpeechSource = "cloud" | "openai";

const WAIT_MS = 60_000;

/** The audio of `text`, as a file any player takes. */
export async function naturalSpeech(source: SpeechSource, key: string, text: string, heard?: CloudHeard): Promise<ArrayBuffer> {
	if (source === "cloud") {
		const r = await cloudSpeech(key, text, heard);
		if (!r.ok) throw new Error(r.message);
		return r.data;
	}
	const pass = await openaiPass(key);
	// A browser's socket can't carry a header, so the pass goes in as a protocol name.
	const ws = new WebSocket(`${API_BASE.openai.replace(/^http/, "ws")}/realtime?model=${VOICE_MODEL}`, ["realtime", `openai-insecure-api-key.${pass}`]);
	try {
		return (await readOver(ws, text, { ms: WAIT_MS })).audio;
	} catch (e) {
		if (e instanceof VoiceError && e.kind === "account") throw new Error("OpenAI refused the voice. Check your key and its credit.");
		throw e;
	}
}

/** A short-lived pass for one socket, so the key itself only goes in a header. */
async function openaiPass(key: string): Promise<string> {
	const r = await Promise.race([
		requestUrl({
			url: `${API_BASE.openai}/realtime/client_secrets`,
			method: "POST",
			headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
			body: JSON.stringify({ session: { type: "realtime", model: VOICE_MODEL } }),
			throw: false,
		}),
		new Promise<never>((_, no) => window.setTimeout(() => no(new Error("The voice took too long.")), 15_000)),
	]);
	const pass = r.status === 200 ? (r.json as { value?: unknown } | null)?.value : undefined;
	if (typeof pass !== "string" || !pass) throw new Error(`The voice had a problem (${r.status}).`);
	return pass;
}
