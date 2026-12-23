import { test } from "node:test";
import assert from "node:assert/strict";
import { anthropicTakesEffort, capabilities, geminiTakesLevel, isOpenAIReasoning, openAIToolsByResponses, supportsEmbeddings, supportsVision, type ProviderId } from "../src/providers";

test("each provider's capabilities, as the table gives them", () => {
	const row = (provider: ProviderId, model = "m") => {
		const c = capabilities({ provider, apiKey: "k", model });
		return [c.tools, c.vision, c.embeddings, c.local, c.metered];
	};
	assert.deepEqual(row("anthropic"), [true, true, false, false, false]);
	assert.deepEqual(row("openai", "gpt-5.6-terra"), [true, true, true, false, false]);
	assert.deepEqual(row("openai", "text-davinci"), [true, false, true, false, false]);
	assert.deepEqual(row("gemini"), [false, true, true, false, false]);
	assert.deepEqual(row("deepseek", "deepseek-v4-pro"), [true, false, false, false, false]);
	assert.deepEqual(row("deepseek", "deepseek-flash"), [true, true, false, false, false]);
	assert.deepEqual(row("openai", "gpt-10-sol"), [true, true, true, false, false]);
	assert.deepEqual(row("ollama", "llava:7b"), [false, true, true, true, false]);
	assert.deepEqual(row("custom"), [true, false, true, true, false]);
	assert.deepEqual(row("grillcloud"), [false, true, false, false, true], "tools wait for the server to say");
	assert.equal(supportsVision("ollama", "qwen3:8b"), false);
	assert.equal(supportsEmbeddings("anthropic"), false);
	const agent = capabilities({ engine: "codex", model: "Codex", agent: async () => ({}), agentImages: true });
	assert.deepEqual([agent.tools, agent.vision, agent.local, agent.metered], [false, true, false, false]);
});

import { isUsageLimit } from "../src/engines";

test("isUsageLimit tells a used-up subscription from a fault", () => {
	assert.equal(isUsageLimit("Claude AI usage limit reached|1762700400"), true);
	assert.equal(isUsageLimit("You've hit your limit · resets 3pm (Europe/Stockholm)"), true);
	assert.equal(isUsageLimit("You've hit your usage limit. Upgrade to Pro or try again in 2 hours."), true);
	assert.equal(isUsageLimit("429 rate_limit_error: Number of requests exceeded"), true);
	assert.equal(isUsageLimit("Your credit balance is too low to access the Anthropic API."), true);
	assert.equal(isUsageLimit("insufficient_quota"), true);
	assert.equal(isUsageLimit("Claude Code stopped with an error."), false);
	assert.equal(isUsageLimit("It stopped after too many steps. Ask it to go on."), false);
	assert.equal(isUsageLimit("ENOENT: no such file or directory"), false);
});

test("a model newer than this Grill is asked the way its family is", () => {
	for (const m of ["claude-opus-4-5", "claude-opus-5-6", "claude-sonnet-4-6", "claude-sonnet-5-6", "claude-haiku-5-5", "claude-fable-5-2", "claude-opus-6", "claude-sonnet-7-1"]) assert.ok(anthropicTakesEffort(m), m);
	for (const m of ["claude-haiku-4-5", "claude-haiku-4-5-20251001", "claude-sonnet-4-5", "claude-sonnet-4-5-20250929", "claude-sonnet-4-20250514", "claude-opus-4-1", "claude-opus-4-20250514", "claude-3-5-haiku-latest"]) assert.ok(!anthropicTakesEffort(m), m);
	assert.ok(isOpenAIReasoning("gpt-6.3-astra") && isOpenAIReasoning("gpt-10") && !isOpenAIReasoning("gpt-4o"));
	assert.ok(openAIToolsByResponses("gpt-6.1-terra") && openAIToolsByResponses("gpt-10") && !openAIToolsByResponses("gpt-5.6-terra"));
	assert.ok(geminiTakesLevel("gemini-helium") && geminiTakesLevel("gemini-4-carbon") && !geminiTakesLevel("gemini-3.8-flash"));
});
