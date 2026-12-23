# Which model should I use with Grill?

Grill asks a model to do two jobs, and they need different amounts of muscle:

1. **Write questions** from your notes. Easier. Most models do this well.
2. **Grade your answers** generously on wording but strictly on substance, and name the
   misconception when you slip. Harder. This is where weak models get it wrong, either by
   marking a correct answer wrong or by waving through a vague one.

So pick for the grading. Everything below is about getting grading you can trust for the least
money, or for free.

**The short version: use Grill Cloud.** Press Start free in Grill and it runs on Claude
models chosen for their grading and kept current: a fast one writes the questions, and a
stronger one marks your answers and runs Chat. There is no key to get and nothing to configure. It's
free to try, then $7.99 a month. The rest of this page is for when you'd
rather bring your own key or run a model on your own machine.

Two questions decide it: **do you have an API key?** and **what can your machine run?**

---

## If you have a key

You give Grill the key in settings; it talks only to that provider, and it costs tokens per
session (more notes and more questions cost more). Any of these are a good default. They're
ordered roughly cheap → sharp within each provider.

| Provider | Cheap & fine | Best grading | Notes |
|---|---|---|---|
| **Anthropic** | `claude-haiku-5-5` | `claude-sonnet-5-6` | Sonnet is Grill's default and grades sharply. Haiku is plenty for generation. Opus 5.6 and Fable 5.2 work too, and cost more. |
| **OpenAI** | `gpt-6-luna` | `gpt-6.2-sol` | Grill's default, `gpt-6.1-terra`, sits between the two. `gpt-6.3-astra` is the strongest and costs the most. |
| **Google** | `gemini-helium` | `gemini-4-carbon` | Helium is Grill's default and has a free tier. Carbon and Neon need a paid key. |
| **DeepSeek** | `deepseek-flash` | `deepseek-v4-pro` | A fraction of Sonnet's price, and half that again off-peak. A strong value pick. |

Settings lists the models your own key can use, straight from the provider, so a new one is
there as soon as the provider has it. Chat on Claude Code or Codex lists the models that
program offers you. You can also type any model ID by hand.

**Cheapest sensible setup:** let the cheap model write the questions and grade, or mix modes,
AI writes questions and you grade yourself, to roughly halve a session's cost.

**Best-for-money:** `deepseek-flash` if you want a hosted key that barely costs anything;
`claude-sonnet-5-6` if you want the grading to be as good as it gets.

---

## If you have no key: run it locally

Set the provider to **Ollama** and Grill runs entirely on your machine. Nothing leaves it,
nothing is billed. Install [Ollama](https://ollama.com), `ollama pull` one of the models
below, and pick it in settings. Grill turns off these models' "thinking" mode automatically,
which is the difference between a grade in seconds and a grade in a minute.

The honest trade: small local models grade less sharply than the paid ones. They're right most
of the time and occasionally too harsh on a borderline answer. For daily review that's fine;
for high-stakes prep, a cheap hosted key (DeepSeek, Gemini Flash) grades noticeably better.

Pick by how much RAM you have. Bigger is better at grading; the tags are Ollama model names.

| Your RAM | Pull this | Reality |
|---|---|---|
| **8 GB** | `qwen3:4b` or `llama3.2:3b` | Runs, but grading is rough. Grill Cloud's free credits will serve you better. |
| **16 GB** | **`qwen3:8b`** | The sweet spot for a laptop. Verified on an M4/16GB: valid structured grades in **3–9s** each, correct misconception tags, sane verdicts. This is the recommended no-key model. |
| **24–32 GB** | `qwen3:14b` or `gpt-oss:20b` | Meaningfully better grading, still comfortable. |
| **32 GB+** | `qwen3:32b`, `gpt-oss:20b`, or `glm-4:9b` | Closest a local model gets to the hosted ones. |

`qwen3` (Alibaba) and `glm-4` (Zhipu) are open-weight models you can run with no account and no
key at all. The frontier open-weight models people rave about, DeepSeek-V3, Kimi K2, GLM-4.5,
are datacenter-sized and won't fit on a laptop; you'd reach those through a hosted key, which
puts you back in the section above.

---

## For Chat: Claude Code, Codex or opencode

Chat can also run on the Claude Code or Codex installed on your computer, under your own sign-in, which draws on the plan you already pay for, or on opencode, which Grill can install and whose free models need no account. Tests are written and graded by the provider chosen above when one is set up; only without one do they run on the program Chat uses. Set the engine with the button under the chat box, or under Engine on the Basic tab of Grill's settings. Desktop only.

In Chat, the model matters in a second way. Grill Cloud and keys for Anthropic, OpenAI, DeepSeek and OpenAI-compatible endpoints can read, search and change notes, use MCP servers and skills, and read web pages; Gemini and Ollama answer in text only. Of these, only Grill Cloud and an Anthropic key can also search the web, since the search is Anthropic's own.

---

## Quick answer

- **Want the best, don't mind paying:** `claude-sonnet-5-6`.
- **Want cheap and hosted:** `deepseek-flash` or `gemini-helium`.
- **Want no key, have a normal laptop:** Ollama + `qwen3:8b`.
- **Want nothing to install:** Grill Cloud, free to try.
- **Want Chat on a plan you already pay for:** Claude Code or Codex.
