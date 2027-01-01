# Changelog

## Unreleased

- **Grill Cloud's terms changed on 1 January 2027.** They now say that Grill Cloud isn't
  available in every country, and that you can ask for a refund of a plan or credits you
  have paid for and can't use for that reason. The full terms are at
  https://grill.onbridger.com/terms.
- **Ollama is no longer a provider.** If you were using it, Grill sends nothing to any other
  provider until you pick one in settings, even if you have an old key saved. Your schedule and
  questions are kept. You can still run a local model through an OpenAI-compatible server such as
  LM Studio, with the Custom provider, and opencode can still use the Ollama models on your
  computer.

## 9.0.2

- **Grill Cloud's privacy policy changed on 1 January 2027.** If you use your own API key,
  Ollama or an agent program on your computer, none of this affects you.
  - Grill Cloud now checks which country a request comes from, because its model providers
    don't serve every country. Cloudflare works out your country and region from your
    network address. They are used for that check and never stored.
  - Requests are now normally processed in the European Union, rather than at the
    Cloudflare location nearest to you. Cloudflare may still process some elsewhere.
  - When a provider refuses a request, the hourly totals now include its error code and
    the location Grill's server called from. They contain nothing about you.
  - The full policy is at https://grill.onbridger.com/privacy.
- **Grill Cloud is no longer available in countries its model provider doesn't serve.** If
  you are in one, Grill says so when you try to use it. You can still see your balance and
  delete your account, and any credits stay on it. If you have paid for credits or a plan
  you can no longer use, write to inquiries@onbridger.com for a refund.

## 9.0.1

- **No more dark box on the home screen.** With Grill in the sidebar, the open note's name
  under the flame sat on a patch of a different grey. It now matches the pane.

## 9.0.0

- **A new look that matches Obsidian.** Grill now takes the colours and type of your theme,
  in light and dark mode. The arcade look is still there: set Look to Arcade in Grill's
  settings. It has a light version now too.
- **One box on the home screen.** Write in it, then press Send to ask or change something,
  or Test me to be tested. Your numbers moved to Progress.
- **Your open note, and what it links to,** sit around the flame on the home screen. Press
  a note to add it to your message.
- **Send no longer waits for your whole vault.** With notes in iCloud or OneDrive that had
  been taken off the disk, Send could sit for a long time with nothing to show for it, and
  each extra press started another chat. It now shows what it is doing, starts without
  waiting for all of them, and takes one press as one message.
- **Test me understands "tell me about money".** It used to look for the word "tell" too.
- **First run starts with what you want to do:** ask about your notes, clean up a note, or
  be tested on one.

## 8.11.2

- Code clean-up after Obsidian's plugin review. The messages behind the natural voice are
  now checked by type. Nothing changes in how Grill works.

## 8.11.1

- **The natural voice keeps working after January.** OpenAI is closing the speech model it
  ran on, so it now uses the one that replaces it. The voice is the same one.
- The new model can stray from what it is given to read. Grill checks what was said
  against the text, and uses your device's voice when the two don't match.

## 8.11.0

- **The latest models.** Chat on Claude Code now lists the models your Claude Code has, so
  a new one is there without waiting for a Grill update. Today that adds Fable 5.2,
  Opus 5.6 and Sonnet 5.6.
- With your own key, the defaults are now Claude Sonnet 5.6, GPT-6.1 Terra and Gemini
  Helium. If you were on the old default you are moved once. A model you picked yourself
  stays.
- Chat can use your notes and tools on OpenAI's GPT-6 models, which take tools only
  through OpenAI's newer API.
- Claude and DeepSeek keep their own reasoning from one step to the next while Chat works
  in your vault. DeepSeek requires this and could stop part way without it.
- DeepSeek Flash can read images.

## 8.10.1

- **Security: a vault's own Claude Code or Codex setup is asked about first.** A vault
  with a `.claude` or `.codex` folder, or `.mcp.json`, could start programs on your
  computer when Chat ran in it. Grill now asks before using that setup. If you say no,
  the program answers with your own setup only. Codex no longer records a vault as
  trusted because Chat was set to Auto.
- **Security: Auto asks before anything is sent out.** Reading a web page, or using a
  server's tool that can change something, now shows the card at Auto too.
- The card says when a file is outside the vault, and shows what a server's tool was given.
- A page Chat reads can't lead to your own computer or network. On desktop this now
  covers redirects, and names that point there.
- If you used Codex in Chat at Auto before this version, Codex may still list the vault
  as trusted. To undo that, delete the vault's `[projects."…"]` entry from
  `~/.codex/config.toml`. Leave it if you trust the vault.

## 8.10.0

- **Grill Cloud is where first run starts.** The first screen has one button, Start
  free. The other ways to run Grill are behind a link under it and in settings: Claude
  Code, Codex or opencode on your computer, your own API key, or Ollama.
- **More ways on when credits run out.** The out-of-credits window now also offers the
  agent program on your computer, or installing opencode, beside the plan and the packs.
- **The test box reads what you type.** "test me on my GDP notes" finds the note. A
  topic that is in no note's name is looked up in the notes' text, and Grill says which
  notes it picked. A topic found nowhere says so, and no test starts on something else.
- The summary lists the questions you were asked, not the note's name once per
  question, and no longer calls a note both solid and to review.
- No "Mark correct" on a question you skipped, and no "Correct." under "Correct".
- The answer row and the summary's buttons wrap in a narrow side panel.
- "Last:" on home shows note names without link brackets.

## 8.9.1

- Settings → Agents no longer has Connect an agent. Agents already connected keep
  working, and their answers still count.

## 8.9.0

- **Edit in the note.** Select text, or put the cursor where something is missing, and
  run "Edit the selection, or write at the cursor". A box opens under the passage. Say
  what should change and the new wording appears there, word by word against the old:
  removed words struck through, new ones marked. Accept, reject, or ask for another
  change. Nothing in the note changes until you accept, and accepting is one step of
  undo. Rewrite in the right-click menu now works this way too. Bind the command to a
  hotkey in Obsidian's settings.
- **Pictures in Chat.** Paste or drop a picture into the chat box. It is saved with your
  attachments and sent with the message, on any engine that reads pictures.
- **See what a reply changed.** The list of files under a reply now shows how many lines
  each one gained and lost, and Show changes opens the lines themselves.
- **New commands.** "New chat", "Chat about the current note" and the edit command, each
  ready for a hotkey. "Start session" is now "Open Grill".

## 8.8.1

- The file picker behind "Turn a photo, scan or PDF into a note" no longer sets a style
  directly, which Obsidian's review of 8.8.0 flagged.
- The first-run screen and the description now say what Grill does first: an agent for
  your vault that also tests you.

## 8.8.0

- **Photos, scans and PDFs into notes.** Pick a photo of handwriting, a slide, a scanned
  page or a PDF and Grill writes it out as a Markdown note. Formulas come out as LaTeX,
  tables as tables, and a drawing gets one line that says what it shows. A word it is
  unsure of is marked [?]. The note links to the original, so you can check it. Run
  "Turn a photo, scan or PDF into a note", right-click a picture or PDF in your vault,
  or use the row on the home screen. On a phone the picker opens the camera. It works on
  Grill Cloud, Claude Code, Codex and any key whose model reads pictures, up to 30 pages
  at a time.

## 8.7.14

- **Flashcards.** Review what is due as cards: the question, then the answer, then
  Again, Hard, Good or Easy. The cards are questions Grill already wrote, so there is no
  model call, no wait and no cost on Grill Cloud, and it works with no engine set up.
  Ratings go into the same schedule as a graded answer. Start it from the home screen or
  the "Review due flashcards" command. Keys: Space shows the answer, 1 to 4 rate it.
- **Clearer directory listing.** The plugin description now says what Grill does.

## 8.7.13

- **Your first test starts right away.** After setup, Grill opens a test on a suitable
  note. In a new vault with nothing to test yet, it offers a short sample note.
- **Better review timing.** Reviews are spaced on the same curve the scheduler uses, so
  gentler and stricter targets now give the gaps they promise. The advice on the
  Progress page about these targets also points the right way.
- **Finish on Grill Cloud.** When Claude Code, Codex or opencode reaches its usage limit,
  Grill offers to finish on Grill Cloud instead of showing the error.
- **Cheaper chats on Grill Cloud.** The part of a request that repeats between messages
  is sent so it can be reused, and free accounts send a smaller first message.
- **Safer startup.** Editing a note while Grill is starting no longer risks saving over
  your record.

## 8.7.12

- **Chat buttons can be clicked.** The status bar no longer covers the buttons at the
  bottom of the chat.
- **Tests start sooner.** Looking for links between your notes now has a time limit, so a
  slow check no longer holds up the first question.
- **Replies stream smoothly.** A reply no longer jumps while it is written, and the chat
  only follows it down if you are reading the bottom.

## 8.7.11

- **Short notes can be tested.** A note of a few plain paragraphs, with no headings or
  terms, was turned away as too short to test. It is now offered.
- **First run fits small windows.** The map behind the first step is left out when there
  isn't room to draw it.
- **Deleting a note is safer.** Removing a deleted note from the record now waits its
  turn, so answers arriving from another agent at the same moment can't bring it back.

## 8.7.10

- **Code-quality fixes** from the Obsidian plugin review: tighter types, no unused code,
  and the exam, import and profile settings built the way Obsidian recommends. Nothing
  changes in how Grill works.

## 8.7.9

- **Safer answers.** Grill now checks its record files before it uses them, and an
  answer from Claude Code or another agent can no longer erase one you just gave.
- **The chip decides what you're tested on.** With a note on the chip in the Test box,
  Get grilled tests that note, even with an instruction typed in. Take the chip off and
  Grill picks.
- **Add context works.** "Make them shorter" now makes the questions shorter, and a
  rewrite says "Rewriting this question".
- **Answer choices light up** when you point at them.
- **No blank replies.** When a model sends back an empty explanation or summary, Grill
  asks again instead of showing a blank.

Under the hood, the code is reorganised into smaller parts, so future changes are easier
to make and to test. Thanks to Magnus for the review behind it.

## 8.7.8

- **Notes in any language.** Search by meaning and picking context by meaning now use a
  model that reads most languages, so a question in Swedish finds notes written in
  English, and notes in other languages are matched by meaning, not only by words.
  The model is about 130 MB, downloaded once on desktop. If you had turned on picking
  context by meaning, Grill asks again with the new size.
- **Chat buttons.** The buttons under the chat box no longer stretch to fill the pane.

## 8.7.7

- **Keep what I read.** Settings, Study, Everything else sets how notes outside an exam
  are scheduled. Study it like an exam is the default and works as before. Keep what I
  read brings fewer new concepts in each day and lets reviews wait longer, for book
  notes, highlights, articles and meeting notes you want to remember.
- **Better picks from your notes.** A price such as "$150 or $100" is no longer taken
  for a formula. Lines about the note itself, such as attendees, author, source or
  date, are no longer turned into questions.

## 8.7.6

- **Exams.** Settings, Study, Exams: add an exam, tick what it covers (the whole vault,
  or the folders you choose, leaving any out) and set its date. Those notes are then
  scheduled to be ready by that day. Reviews come back before the exam and more often
  as it nears, recall is held higher, and new material is paced so all of it is covered
  a day early. After the date they are scheduled as usual again.
- **Your exam in Progress.** Each exam shows its date, the days left and how its
  concepts stand.
- **The model knows.** Questions on an exam's notes are written the way that exam is
  likely to ask them, and the summary Chat starts from names your exams.

## 8.7.5

- **Harder questions as you improve.** A concept you keep getting right now moves from
  easy to medium to hard questions, as it was meant to. Before, the first question
  saved for a concept was asked again at every review, so most concepts never got past
  easy. A right answer to a hard question also waits longer before it comes back.
- **Answer keys are checked.** Each new question is answered separately from its note
  before you see it. If the note shows the expected answer is wrong, the question is
  written again, and dropped if it still fails.
- **More in the record.** Each answer now notes the difficulty and kind of question it
  was, so later versions can pitch questions at the right level for you.

## 8.7.4

- **Your sessions in Bases.** Session notes now carry `correct`, `total` and the notes
  they tested, and `Grill/Sessions.base` lists every session in one table, newest first.
  Older session notes are filled in once.
- **The record in your notes.** Settings, Advanced, Record in note properties writes each
  studied note's status, due date, last tested day and confusions into its properties.
  `Grill/Studied notes.base` then lists them by due date, and other agents in your vault
  can read them straight from the note. It is off by default because it edits your
  notes. Turning it off takes the properties out again.
- **Asked once.** The offer to share context from Claude Code or Codex now shows once,
  even if you leave it without an answer.
- **Plainer settings.** The engine menu names your provider, the Grill Cloud card is
  tidier with clearer reasons to buy, and the interface no longer uses em dashes.

## 8.7.3

- **Draw it from memory.** For notes built around a diagram, Grill can ask you to draw it
  in Excalidraw and mark the drawing: the curves, slopes, shifts, labels and equilibria
  it shows, and what is missing or wrong. Run Draw it from memory from the command
  palette or a note's right-click menu. It needs the Excalidraw plugin, and for now it
  is practice: the drawing is marked but the schedule is left as it is. Drawings are
  kept in `Grill/Drawings/`.

  ![An IS-LM diagram drawn from memory in Excalidraw and marked partially correct](https://raw.githubusercontent.com/theadamdanielsson/grill/main/docs/screenshot-draw.png)

- **Claude Code and Codex see pictures.** The pictures in your notes, and drawings, now
  reach Claude Code and Codex when they write and mark tests, as they already did with
  Grill Cloud and your own key. Codex also returns its answers in the exact shape asked.
- **The engine you pick does everything.** With Claude Code, Codex or opencode as the
  engine, it writes and marks your tests too, not only Chat. A Grill Cloud account or a
  key left from before is no longer used behind it.
- **Grill Cloud, clearer.** The plan and the credit packs sit side by side with their
  prices: try it with 400 credits, the monthly plan with up to 1,650 credits a month,
  or 1,100 credits with no subscription. Packs are on sale to everyone again.

## 8.7.2

- **Grill starts from what you already know.** If you have used Claude Code or Codex,
  Grill offers once to look through those conversations for the topics in your notes:
  whether you were quizzed on them, how it went, and where you started. Chat and your
  tests then start from there. A ChatGPT or Claude data export can be added in
  settings, and you can paste what those tools remember about you. Only tests change
  what counts as known.
- **Share your profile.** Settings, Study, Your profile: copy what Grill knows about how
  you study, or save it as a note, to paste into another AI or send to someone.
- **Exact model names.** The Claude Code model menu lists each model by name, with
  earlier ones below a line.
- **Codex models.** With Codex as the engine, the model menu lists the models your Codex
  offers.

## 8.7.1

- **Add context during a test.** Beside "I don't know", Add context lets you say how the
  rest of the test should be asked: shorter, with numbers, a different type of question.
  The questions still to come are rewritten, and the one on screen too if you tick it.
  It lasts for that test only. Instructions.md stays as it is, and questions written
  for it are not kept for later tests.
- **A bigger home screen.** Tiles, tabs, suggestions and the box are larger and sit
  closer to the edges. The four tiles always line up, and the buttons under the box
  shrink with the pane instead of spilling over it.
- **Map filters** wrap onto a second line instead of running off the edge.
- **Remove a project tested in another agent** from the Progress screen.
- **"Too short to test"** only shows for the note you have open, and names it.
- **Explanations under a question** are headed with the name of what wrote them, such as
  Claude Code, not "Grill (Claude Code)".

## 8.7.0

- **Every chat starts from your record.** A short digest of the whole record goes
  with every message, including chats with no note attached: what is due, your
  weakest concepts nearest the note you are on, and the confusions still showing in
  your answers. Chat needs fewer lookups before it answers.
- **Chat knows why you missed something.** A wrong or partly right answer is now kept
  with its concept, with the reason it was marked down, so Chat can name the exact
  mistake. Answers from before this version are read once from your session notes.
- **Confusions open and close by your answers.** A confusion counts as open while it
  shows in your last few answers on a concept, and as fixed once it stops showing.
- **Plainer labels.** A concept named after a quoted heading or an embedded picture is
  described in words.

## 8.6.1

- **One box on fill-in questions.** The answer goes in the blanks. The box for asking
  about a question is no longer shown under them, where an answer typed into it was lost.
- **Plainer steps in Chat.** On Claude Code, the step where it loads its tools reads
  "Load its tools".
- **Notes at the top of the vault** are listed under the vault's name on the Progress
  screen.
- **Documentation.** The README opens with how Grill keeps state, with a short clip.
  Paying for Grill Cloud, refunds and your account have their own page.

## 8.6.0

- **MCP servers.** Chat on Grill Cloud and your own key uses the tools of the MCP
  servers you add, written as in Claude Code's `.mcp.json` or imported from it. A
  server on the web works on any device; one that runs as a program needs a desktop.
- **Sign in to MCP servers.** A server that needs an account offers Sign in, which
  opens its page in your browser. The sign-in is kept in Obsidian's keychain and
  renewed when it runs out.
- **Skills.** Agent Skills from `Grill/Skills/`, and on desktop from the folders
  Claude Code and `npx skills add` use. The model loads one when a request fits it.
- **The web.** Chat reads web pages on every engine with tools, and searches the web
  on Grill Cloud and Anthropic keys, citing the pages it used.
- **Search by meaning.** An optional index on your computer lets Chat find notes by
  what they are about. It downloads a small model once and sends nothing.
- **Chats.** A Chats list on the home screen: open a past conversation to carry on
  with it, rename it, or delete it.
- **Long chats keep going.** On Grill Cloud and your own key, the start of a long
  conversation is summed up and the latest turns are kept as they were. The saved
  note keeps everything.
- **The whole vault, by its structure.** A question about all your notes is answered
  from a map of their folders, headings, links and tags, and the model reads only the
  notes it needs. These conversations are no longer cut short.
- **Chat knows which note is open.** A message says which note is in the editor when
  it is not the one the conversation is about.
- **Get started.** Until you have tested or chatted once, the home screen offers a
  test or a walk through the note you have open, or your key notes.
- **Notes that only embed a PDF** are no longer called too short to test.
- **A smaller plugin file**, well under the size Obsidian Sync Standard carries.
- Permission prompts cover the new tools: an MCP tool that can change something, and
  every web page Chat reads, ask first at Safe.

## 8.5.0

- **Your agents know what you know.** Settings → Agents → Connect an agent gives
  Claude Code or Codex your record, with one line pasted in a terminal. The agent can
  see your weak spots, explain at your level and test you, and its answers count in
  Grill: the schedule moves, and each agent session gets a session note.
- **Tested in other agents.** The grill-test skill tests you in any agent on a repo,
  a book or anything else, and keeps that record in your home folder. Progress shows
  it by project: what is due, what was missed, and the weakest concepts.
- **Chat starts your reviews.** Chat reads your record on every engine, and when it
  recommends something, a button under the reply starts it: the reviews due, a retry
  of what you missed, or a test on the notes it names. Testing stays in Test.
- **Undo a turn.** A reply that changed notes lists them, with one Undo that puts
  them back. On Grill Cloud, your own key and Claude Code.
- **`@` and `/`.** `@` brings a note into the message. `/` picks a prompt, and on
  Claude Code your own commands and skills are in the list too.
- **Change engine, level and model inside a chat.** A new engine is given the
  conversation so far.
- **Codex and opencode** get the same record tools and buttons as Claude Code.
- **Notes are named as links** in replies, never as file paths.
- **Note counts are rebuilt.** Per-note answer counts that were missing are restored
  from your concepts once, on first load.
- **Grill's own pixel flame** in the ribbon and menus.

## 8.4.1

- **Settings in five tabs.** Basic has Grill Cloud, the engine, persona and
  instructions, and links to the guides. The folders Grill covers are under Study.
  Advanced has the scheduling numbers, then the Grill folder and Restore.
- **The engine says what it covers.** It answers in Chat, and with nothing else set
  up it also writes and marks tests.
- **The monthly plan, in full.** The offer says what the plan covers, how its limits
  reset and what happens at one. On a plan, the card shows how much of each limit is
  used.
- **A line when a newer Grill is out.** Grill checks GitHub once a day, and the home
  screen offers Update or Not now.

## 8.4.0

- **opencode, free.** Grill can install opencode, an open-source agent like Claude
  Code, from the Agents tab in settings or on the first run. It has free models that
  need no account, uses your Ollama models, and can read, search and change the vault
  with the same permission card and levels as the other engines. Its free models may
  keep what you send them to improve the model.
- **Start on what you already have.** On the first run, Grill offers Claude Code, Codex
  or opencode when one is on your computer, ahead of Grill Cloud. Chat starts on an
  installed program instead of saying there is no model.
- **Tests without a key.** With no Grill Cloud, key or Ollama set up, questions are
  written and marked by the program Chat runs on.
- **Settings in tabs:** Basic, Own key, Agents, Study, Scope and Advanced.
- **Chats are named by their topic,** such as `2026-10-14 Real Interest Rate (r)`,
  instead of by the time alone.

## 8.3.0

- **Chat can set Grill up for you.** Say what you are aiming for, such as an exam in
  three weeks, and Chat can change session length, study intensity, question formats,
  easy days, study folders, hints and sounds. Every change is shown before and after
  on one card, to allow or decline. This works on Grill Cloud and on your own key.
- **Chat knows how Grill works.** Ask how to write your own questions, what the Test
  tab offers, or how the schedule works, and Chat answers from a guide built into
  Grill.
- **Ready prompts.** The Prompts button under the chat box is always there, with
  Summarise, Find the gaps, Pull out tasks and Explain simply, then your saved prompts.
- **A shorter first run.** Choose how Grill answers, then land on the home screen and
  pick what to do from there.
- **A cleaner home screen.** The wordmark is gone, so the tiles sit at the top. Grill
  Cloud's credits show as a small ring in its button under the chat box, only when
  Grill Cloud is what answers.

## 8.2.1

- Code and stylesheet tidied to the Obsidian directory's review rules. Nothing changes
  in how Grill works.

## 8.2.0

- **Chat from selected text.** Select text in a note and right-click: the Grill entry
  has Ask about this, Explain, Rewrite and Make a note. The same four are in the
  command list. Ask about this holds the passage above the chat box while you type.
- **Saved prompts.** A note in `Grill/Prompts/` is a prompt you can run again. "New
  saved prompt" creates one, and "Run a saved prompt" sends one about the open note
  with whatever is selected. Write `{{selection}}` where the selected text should go.
  Once you have one, a Prompts button under the chat box puts it in the box.
- **A model button under the chat box.** With your own key it lists the models on your
  account, and the one you pick also writes and marks tests. With Claude Code it
  offers Default, Opus, Sonnet and Haiku.
- **Grill Cloud answers more than study questions in Chat.** Drafting, rewriting and
  planning in your notes are no longer turned away.

## 8.1.0

- **Grill Cloud has a monthly plan.** $7.99 a month plus tax covers Chat and tests, and
  you can cancel anytime. Subscribe from the Grill Cloud card in settings, or from the
  pop-up when the free credits run out.
- **The plan has usage limits.** They apply to any five hours, any week and each month.
  When one is reached, Grill says so and roughly when it frees up.
- **Credit packs are for going past a limit.** They come up when a plan's limit is
  reached. Credits you already have still work, and they do not expire.
- **Hints are written only when hints are on.** With "Hints in tests" off, questions are
  written without hints, which makes them quicker to write. Questions written that way
  have no hints if you turn the setting on later.
- The buttons in the out-of-credits pop-up match the Grill Cloud card.

## 8.0.1

- **A rewrite starts from the whole note.** Chat reads a note in full before it
  rewrites it, so properties and the end of a long note are no longer at risk. A note
  too long to read whole is changed in parts. The card for a rewrite says how many
  lines the note has now and how many it will have.
- **What Chat writes into a note is made inert.** Remote pictures, HTML and blocks a
  plugin would run are written as plain text, in edits, new notes, Insert at cursor and
  Save as note. What your note already had is left as it was.
- **Always allow covers one kind of change.** Allowing edits does not allow rewrites or
  new notes, and it lasts for the chat. With Claude Code it is kept for the session
  only.
- **Stop stops.** Nothing further is asked of the model after Stop, and a chat left
  open is stopped and saved when its pane closes or a test starts.
- **A turn that broke off after changing something is kept**, with a line saying so,
  and each message is sent with the note as it reads now.
- **Coming from the mode without AI.** Someone who used Grill without AI and has a key
  saved is asked before that model is used.
- **Fewer repeated requests.** A slow or failed reply is no longer asked for three
  times, and a change too long for one request is not sent again and again.
- Notes with Windows line endings can be edited across lines. New notes are not made
  in hidden folders or under odd names. Claude Code and Codex start from a Windows path
  with a space in it.

## 8.0.0

- **Grill is a chat now.** The home screen opens on a chat box with two tabs, Chat and
  Test. Chat is for asking and for getting things done in your notes. Test is where
  Grill asks and it counts.
- **Chat works in your vault.** It can read, search, edit, rewrite and create notes, and
  it shows each step as it takes it. A change to a note is shown on a card first, with
  Allow once, Always allow and Deny.
- **Three permission levels.** Safe asks before a change. Plan reads and proposes. Auto
  edits notes without asking.
- **It knows what you got wrong.** Chat is given your record on the note: how each
  concept has gone, what you answered before, what you asked about. Explanations start
  from there.
- **Run it on Claude Code or Codex.** Chat can run on the program installed on your
  computer, with your own sign-in. Desktop only. Tests still use Grill Cloud, your key
  or Ollama.
- **Grill Cloud and your own key can do it too.** On Grill Cloud, Anthropic, OpenAI,
  DeepSeek and OpenAI-compatible endpoints, Chat uses Grill's own note tools. These
  work on a phone.
- **Replies appear as they are written.** And a reply can be inserted at the cursor or
  saved as a note.
- **Suggestions from your record.** The home screen offers a few places to start, each
  with a fact beside it: what you last missed, what is not tested yet, the note you
  have open.
- **Sessions read as a thread.** Finished questions fold away above the one in hand,
  and feedback sits under its question.
- **Ask in the middle of a test.** Type a question in the answer box and Grill answers
  it. The record notes that you needed help.
- **Hints are off unless you turn them on.** A setting brings them back.
- **Catch up, and Retry my misses.** A backlog is spread over the coming days in one
  press. Missed questions can be retried on their own.
- **One screen for questions.** What you last missed, and everything Grill has written,
  each editable.
- **The map moved to Progress.** The home screen is for starting; the map is with the
  rest of your progress.
- **The mode with no AI is gone.** Grill needs a model for questions and grading: Grill
  Cloud, your own key, or Ollama. If you studied with no AI, pick one of those to
  carry on. Your schedule and history are kept.

## 7.1.2

- **Out of credits, with the packs right there.** When Grill Cloud credits run out, a
  pop-up now offers the packs where you are. Before, a notice pointed to settings and
  was gone in seconds.
- **It waits for the payment.** Pick a pack and it stays up while checkout is open, then
  closes when the credits arrive.

## 7.1.1

- **A theme to match.** [Grill, the theme](https://github.com/theadamdanielsson/grill-theme)
  puts the rest of Obsidian in Grill's colours, dark and light. With it on, Grill's
  screens follow your light mode. On every other theme they look as they did.
- **Lettering has its own colours.** A snippet or theme can now recolour what Grill
  writes without touching what it fills, so the map and the buttons keep theirs.

## 7.1.0

- **Two steps to your first question.** Setup no longer opens on a welcome screen. Pick
  how your questions get written, then start.
- **Start on the note you have open.** A new install is offered a first session on the
  open note, when there's enough in it to ask about. Picking folders is one click away.
- **No dead end when the free credits are out.** If Grill Cloud has none to give, setup
  stays where you can pick another way, and how Grill studies goes back to what it was.
- **A map on the setup screen.** Under the step, notes turn amber and then green, the
  way your own map fills in. It stands still if your system asks for less motion.

## 7.0.3

- **Diagram text is drawn in your theme's font.** A diagram's labels could come out in
  the browser's default serif, not the font the diagram was laid out in, so text
  didn't fit its boxes.

## 7.0.2

- **Diagrams draw.** A diagram in an explanation or a follow-up could go missing
  without a word. Grill now draws it properly, and if one can't be drawn you see what
  was written instead of nothing.
- **What a model writes can't act on your vault.** A reply is text, math, tables, code
  and pictures from your own notes. A picture from the web, HTML, or a code block another
  plugin would run is shown as plain text instead. This matters most when you study
  notes someone else wrote.
- **The start screen fills its pane.** No empty strip under it in a tall pane.

## 7.0.1

- **A busy provider no longer ends your session.** When your own key's provider is
  rate-limiting or briefly down, Grill waits a few seconds and asks again, twice at most.
- **Errors say what to do.** A rejected key, a model that doesn't exist, a provider
  that's rate-limiting, a server Grill can't reach: each is said in a sentence, not as a
  raw API error. If Ollama doesn't have the model, Grill gives you the `ollama pull` line.
- **The model list says why it's empty.** A wrong key or an Ollama that isn't running
  now shows on the Model row in settings.
- Grill Cloud no longer quotes a number of credits per session before you've had one.
  It varies too much with your notes.

## 7.0.0

![Grill 7.0](https://raw.githubusercontent.com/theadamdanielsson/grill/7.0.0/docs/release-7.svg)

**Grill 7.0 is Grill Cloud.** Press Start free and you're studying. No API key. No sign-up.

Getting an API key was the hardest part of Grill. Now it's optional.

- **Grill Cloud.** Grill writes your questions, grades your answers and explains them,
  with nothing to set up. You get free credits to try it while each day's last. After
  that, credit packs from $3.99 + tax. You pay once per pack, credits don't expire, and
  Grill tells you what each finished session used. It runs on Claude Sonnet 5.5. Your notes go
  through my server to Anthropic and aren't stored on mine. The
  [privacy policy](https://grill.onbridger.com/privacy) says exactly what is.
- **Explain this, then keep asking.** One button explains an answer, with a diagram or
  the image from your note when it helps. Underneath is a box for follow-ups, and the
  conversation carries on down the page. It's written into the session note when you
  finish the session.
- **A natural voice.** Questions, feedback and explanations can be read aloud in a
  natural AI voice, on Grill Cloud or with an OpenAI key. Press the speaker and it reads.
  If you use your own OpenAI key, that's now what the speaker uses, billed to your key.
  You can switch back to your device's voice in settings, which works everywhere.
- **A calmer question screen.** One line of buttons: Submit, how sure you are, a hint,
  I don't know. After the answer: Next question and Explain this. Bad question is a
  small flag.
- **No key to look after.** Grill Cloud's balance is shared by every vault on a device
  and follows a synced vault to your other devices. Nothing to copy, nothing to paste.
- **Setup in three steps.** What Grill is, how your questions get written, which notes.
  "Show setup again" in the command palette brings it back.
- **Your own key still works.** So does Ollama, and so does studying with no AI at
  all. Nothing of yours goes through my server unless you choose Grill Cloud.

Smaller things:

- Image questions only come from labelled diagrams now, not from slides or pages of
  text, and a note gives at most one per session.
- The home screen shows your Grill Cloud credits in the corner, like an arcade machine.
- The dashboard's arc is worked out at the end of a session on Grill Cloud, so nothing
  is spent in the background.

## 6.2.0

- **Your API key moves to Obsidian's keychain.** It used to sit in the plugin's data
  file as plain text, which travels with whatever syncs or backs up your vault. Grill
  copies it across on first launch and removes the old copy on the next one, once the
  keychain has shown it kept it. The keychain belongs to one device and doesn't sync,
  so update Grill on every device, and expect each one to ask for the key once. Obsidian
  older than 1.11.4 has no keychain; there the key stays where it was.
- **Grill's settings show up in Obsidian's settings search.** Obsidian 1.13 and later.
  Tuning is now its own page instead of a fold-out.
- **Claude Sonnet 5.5 is the default Anthropic model.** Installs still on the old
  default, Sonnet 5, move to it once. A model you picked yourself is left alone.
- **Fix: GPT-6 models couldn't see images.** Grill didn't recognise them as able to, so
  questions about a diagram went out without it.
- The model lists shown before your key is checked are current again (Opus 5.5,
  GPT-6.1 Sol).

## 6.1.1

- **Fix: Grill could fail to load on iPhones and iPads older than iOS 16.4.** 6.1.0 added
  a regex those versions can't read. It's gone, and PDFs are split into sentences the
  same way as before.
- Small clean-ups flagged by Obsidian's plugin scan: model errors are always real
  errors, diagrams render through Obsidian's own helpers, and two unused leftovers
  are removed.

## 6.1.0

- **Fix: starting a new session in the middle of one threw away its answers.** Grill kept
  your grades in memory until the session ended. Clicking the due count in the status
  bar, "Review due", "Grill this note" or "Redo" mid-session reloaded from disk and lost
  them. It now saves first.
- **Fix: one failed model call cost the whole session.** A rate limit or dropped
  connection sent you back to the home screen without saving. Your answers are now kept,
  and the message says so.
- **Progress is saved as you go.** A few seconds after each answer, and whenever Obsidian
  goes to the background. On a phone the app can be killed without warning, and a session
  used to vanish with it.
- **Fix: double-tapping a self-grade button graded the next question too.** The buttons
  now lock after one tap.
- **Fix: editing a note with an embedded PDF stopped its PDF questions coming due.** The
  edit check only read the note's own text. It now reads the PDF too, and questions this
  already hit get their review dates back, spread over the next week rather than all at once.
- **Fix: a sync hiccup could wipe your history.** If a Grill data file existed but couldn't
  be read (iCloud still downloading it, a sync lock), Grill treated it as empty and saved
  over it. It now refuses to write to that file until it can read it again, and tells you.
  A save that fails is also kept and retried, instead of being quietly dropped.
- **Fix: deleting a note wiped the history of a different note with the same name.** Only
  when no other note still has that name now.
- **No more waiting forever.** Model calls give up after three minutes (five for local
  models), and there's a Stop button while a question is being written.
- **Fix: answers cut off mid-way read as "Empty model response".** When a model runs out of
  room, Grill now retries once with twice the space.
- **Fix: date ranges were rewritten.** "1914–1918" came out as "1914, 1918" in questions and
  answers.
- **Exam papers: the rules at the top aren't quizzed any more.** Time limits, laptop and
  calculator rules and how to correct an answer used to become questions.
- **Updated default models.** Gemini 3.8 Flash and DeepSeek's `deepseek-flash`. If you were
  still on a model that used to be Grill's default (like `gpt-5-mini`, which OpenAI shuts
  down on 11 December), you've been moved to the current one. Models you picked yourself
  are left alone.
- **Setup asks for your key up front.** Choose AI on the welcome screen and you can pick a
  provider, paste a key and check it works, without a trip to Settings. Big vaults also
  get a filter on the folder list.
- **Phones no longer download the 25MB meaning-search model** just because it was switched
  on at your desktop.

## 6.0.2

- **Fix: the Untested count jumped after a session, as though finishing one had
  un-learned five notes.** Accepting the new end-of-session offer to quiz your diagrams
  turned image occlusion on, and the home screen's "Untested" tile silently subtracts
  notes it thinks are unquizzable — a set that was computed from whether occlusion
  happened to be enabled. Turning it on reclassified every note holding an embed, so a
  vault of screenshot-stub notes watched Untested go 1 to 6 straight after a session. No
  note's study state had changed; only what the tile was counting. Quizzability is now
  judged the same way whichever features are switched on.
- **Fix: notes whose content is an embedded PDF were filed as unquizzable.** A
  `![[worksheet.pdf]]` note is one of the most quizzable things in a vault — Grill reads
  the PDF's text — but the check only looked at the note's own markdown, so those notes
  were hidden from the Untested count whenever occlusion was off.
- **Fix: a PDF-only note was mistaken for something image occlusion could read.** The
  check counted embeds of any kind; occlusion only reads raster images.
- **Fix: the four home-screen tiles didn't add up.** Notes counted every note while
  Untested quietly subtracted the unquizzable ones, so a 167-note vault read as
  2 + 158 + 6. Both totals are now corrected together.

## 6.0.1

- **Fix: two in-session messages pointed at settings that 6.0.0 had moved.** Running
  out of new material for the day told you to raise "New concepts per day" in Settings,
  and the debrief's true-retention line suggested "Personalize FSRS to your own memory"
  or lowering "Review frequency" — the first two now live in the collapsed Tuning block
  and the third isn't a button any more, so following either sent you scanning a page
  they weren't on. Both now name Study intensity, which is the control that actually
  governs them.
- **Docs: the setup instructions still described the old settings page.** The no-key
  walkthrough in the README and in models.md told you to set "Where questions come from"
  and "Grading", two dropdowns 6.0.0 merged into one Study mode; troubleshooting pointed
  at the same missing dropdown, and the feature tour listed three toggles (compact
  layout, progress bar, hiding the note name) that Grill now works out for itself.

## 6.0.0

- **The settings page is a third the size.** It had grown to 40 controls, and about
  half of them asked you to have an opinion on things you have no way to form one
  about: what share of a session new material may claim, how much a graph number should
  weigh coverage against mastery, whether the grader should run a consensus of calls.
  Those aren't preferences, they're implementation. What's left is what only you can
  answer — your key, your folders, how you want to be quizzed — plus a Tuning block at
  the bottom holding every number the scheduler actually runs on, for anyone who wants
  it. **Nothing you'd set is lost:** your existing scheduling numbers are read forward
  exactly as they are, and if they don't match one of the new presets they simply read
  as Custom and keep working.
- **New: Study intensity.** One choice — Relaxed, Steady, Intense — instead of four
  separate sliders for review frequency, new concepts per day, new-material share, and
  the guarantee toggle. Steady is exactly what the old defaults added up to, so an
  untouched install schedules identically.
- **Grill now works out things you used to have to switch on.** Careful grading runs
  itself, but only on the answers where lenient marking actually happens (a partial
  verdict, or a "correct" on an answer visibly thinner than the expected one), so it
  costs a fraction of what the old always-on toggle did and catches the same errors.
  The note name is hidden per question, exactly when its words would give that
  question's answer away, instead of all the time or never. Compact layout follows the
  pane's real width rather than a toggle that described one. The confidence check is on
  for everyone, sampled on one question in four rather than asked on all of them. FSRS
  fits your own memory automatically once you've got the review history for it, instead
  of waiting behind a button most people never pressed. Missing links by meaning turn
  on wherever your provider has an embeddings API.
- **The two features that download something now ask where it matters.** Image
  occlusion (~10MB OCR engine) and meaning-based prompt context (~25MB embedding model)
  used to be settings toggles nobody could evaluate. They're now offered at the end of a
  session that showed they'd have helped — "3 notes you just studied have diagrams Grill
  could quiz you on" — with the download named and a "no thanks" that sticks. Nothing
  downloads unless you say yes.
- **Moved: "Clear cached questions" is now a command** (`Grill: Clear cached
  questions`), alongside `Grill: Rebalance upcoming due dates`, which already was one.
  One-shot maintenance isn't a setting.
- **Fix: "Restore recommended settings" re-armed one-time migrations.** It reset the
  flags that record a migration has already run, so on the next launch those migrations
  fired again and silently overwrote a deliberate post-Restore choice of 0 new concepts
  per day or "off" grade numbers — the exact thing the flags exist to prevent.
- **Fix: "Restore recommended settings" left personalized FSRS weights live.** It
  cleared them from disk but not from the scheduler, so they kept applying until the
  next Obsidian restart.

## 5.9.0

- **New: prompt context can now be picked by meaning, not just wording.** Long notes
  and reference documents already got trimmed down to their most relevant sections
  before hitting the AI prompt (5.8.7), but the ranking was exact-substring matching —
  a section titled "how verbs change form" would never match a concept labeled "verb
  conjugation," since they share no words. A new opt-in setting ("Pick prompt context
  by meaning, not just wording," off by default) ranks by on-device embedding
  similarity instead, catching paraphrases the old ranking missed. Runs entirely
  locally — no API key, no note content sent anywhere — but downloads a small (~25MB)
  model from Hugging Face the first time it runs, which is why it's opt-in rather than
  automatic. Falls straight back to the exact-wording ranking on any failure, which
  itself still falls back to a flat truncation, so this can never make things worse,
  only sometimes better.
- **Fix: three AI provider defaults had gone stale.** OpenAI's default (`gpt-5-mini`)
  and Gemini's (`gemini-2.5-flash`) were both several generations behind and already on
  their providers' deprecation paths; DeepSeek's (`deepseek-chat`) had been quietly
  repurposed into a legacy alias rather than removed. New installs now default to
  `gpt-5.6-terra`, `gemini-3.7-flash`, and `deepseek-v4-flash` respectively — this only
  affects fresh setups and the fallback model list, never a model you've already
  chosen in Settings.

## 5.8.10

- **Fix: past 30 questions, most progress-bar segments read orange even in a session
  going mostly fine.** 5.8.8 colored a bucketed segment orange the moment it wasn't
  100% one verdict — but at the bucket sizes a normal session actually produces (as
  small as 2 questions per segment, with three possible verdicts per question), almost
  no bucket is perfectly uniform, so orange ended up the default outcome regardless of
  how well the session was actually going. A bucket is now colored by its majority
  verdict: mostly-correct reads green, mostly-incorrect reads red, and orange is kept
  for genuine ties or a bucket a partial-credit answer actually leads — partial credit
  still doesn't get to read as a win.

## 5.8.9

- **Fix: a rejected "Bad question" could still come back.** 5.8.1 made "Bad question"
  tombstone the rejected variant instead of deleting it, so its text would steer later
  generations away from repeating it. But the per-concept variant cache is capped at
  8 variants, and that cap was applied across rejected and live variants together —
  once 8 newer variants piled up for the same concept, the tombstone aged out of the
  cap and was silently dropped. With it gone, nothing stopped the model from
  regenerating the same broken question, and it would get served again as if it were
  new. Rejected variants are now exempt from the cap and are never evicted, so a "Bad
  question" really doesn't come back.

## 5.8.8

- **Fix: one wrong answer turned an entire progress-bar segment red, even with
  several correct answers bucketed alongside it.** Past 30 questions, the session
  progress bar buckets consecutive questions into a single segment and colored it by
  the single worst outcome inside — a bucket of five correct answers and one miss
  read identically to a bucket that was all misses. Bucket color is now based on what's
  actually in it: solid green only if every answer was correct, solid red only if every
  answer was wrong, and a mixed bucket (or a bucket of partial-credit answers) now
  shows the "mixed" orange instead of defaulting to red.

## 5.8.7

- **Improvement: a long note or a big reference document kept whatever fell in the
  first 4000 characters, not whatever was actually relevant.** The prompt context sent
  alongside a generation/grading call was a flat character-count truncation — a note
  or an uploaded PDF past the cutoff just lost everything after it, regardless of
  whether the material that got cut was the material actually being tested. A note
  is now ranked by relevance to its own extracted concepts first: the sections that
  actually contain quizzable material are kept in full, in their original order,
  while everything else survives as a short stub (its heading, or its first line)
  instead of disappearing outright. Falls back to the old flat truncation whenever
  there's nothing to rank against or nothing matched — never worse than before,
  often meaningfully better on long or reference-heavy notes.

## 5.8.6

- **Fix: no way to clear a match question's answer, only reassign it.** Once you'd
  tapped a right-side answer onto a left term, the only way to change it was to arm
  the row again and pick a *different* answer — there was no way to just undo it and
  leave the row unmatched. That's exactly the move a match question by elimination
  needs: clear a guess and come back to it after the ones you're sure of. A small ✕
  now appears on any filled slot; tapping it frees that answer back into the pool and
  resets the row to "Tap a match →" without touching your other picks.

## 5.8.5

- **Fix: session start re-scanned every uploaded reference document and note from
  scratch, every time — even a fully-cached review with no model call to make.**
  "Get grilled" ran a mandatory, sequential scan of every attached reference document
  (up to the 300-document cap) and every note in scope before it ever checked whether
  the session's questions were already cached. PDF text itself was cached by mtime and
  size, but the actual expensive step — the regex-based concept parser that reads
  headings, bold terms, definitions, LaTeX and cloze cards out of the full text — reran
  on every single file, uncached, on every single session start, one file at a time. A
  due-review session that resolves entirely from the question bank still paid that cost
  in full before showing a single card, and it scaled directly with how much you'd
  uploaded. Concept extraction is now cached per file, invalidated the moment its
  actual text changes rather than on a fixed schedule, and both scans now run in
  parallel instead of one at a time — a review session with nothing changed since last
  time should feel instant again, reference library or not.

## 5.8.4

- **Fix: the progress bar could re-partition segments already on screen, including
  silently un-correcting a "Mark correct".** Past MAX_PROGRESS_SEGMENTS questions, the
  bar buckets several questions into one segment, colored by the worst verdict in it —
  and it recomputed bucket size fresh from the live `targetCount` on every render.
  `targetCount` keeps shrinking through a session (a dropped validator batch during
  background prefetch, "Bad question"), so a shrink didn't just stop adding segments
  going forward, it silently redrew the boundaries for every segment already answered.
  A bucket a "Mark correct" had just turned solid green could absorb a neighboring miss
  on the very next render and read as never having been corrected — and the bar's total
  segment count visibly changing mid-session, especially on a large due-only run, read
  as it "not dividing up properly." Bucketing is now computed once, off the target
  count at the moment the first question rendered, and never recomputed from a later
  shrink — a session that ends earlier than planned just leaves a few trailing segments
  gray instead of reshuffling the real ones.

## 5.8.3

- **Fix: "New concepts per day" set to 0 meant unlimited, not none.** The setting's own
  slider read "0 = no daily cap" — technically documented, but backwards from what
  dragging a "how much new material per day" control to its floor actually communicates.
  With it at 0 and "New material share" nonzero, "Get grilled" pulled in never-before-
  tested concepts with no daily limit at all, each one a genuine, uncacheable model
  call — the real source of latency this whole run of fixes was chasing, unrelated to
  missing-links or prefetch depth. 0 now means exactly what it reads as: no new
  concepts, ever, pure review. Existing installs with 0 stored get carried to the
  shipped default once (same one-shot precedent as 5.x's earlier default migration), so
  nobody upgrades straight from "unlimited" to "none" with no signal — a deliberate 0
  chosen after that sticks.
- **Fix: the daily new-concept cap could throttle a session you explicitly scoped.**
  "Grill this note/folder" and a committed Custom Study pick went through the same cap
  as "Get grilled", so asking to be quizzed on one specific note could come back short
  if the vault-wide daily budget happened to be spent — a limit meant to protect the
  passive default flow, not something that should silently trim a deliberate, bounded
  request. Scoped sessions now ignore the daily cap entirely; only "Get grilled" is
  throttled by it.

## 5.8.2

- **Fix: "Get grilled" — the default, primary review button — still triggered missing-
  link questions and their latency.** 5.8.1 only excluded due-only sessions (status
  bar, "Review due notes"); "Get grilled" sets `dueOnly` false too (it mixes due +
  fresh material, same as a scoped "Grill this note/folder" session does), so it was
  still bucketed in with deliberate exploration and still got bridges. Missing links
  are now scoped to sessions the student explicitly picked content for — "Grill this
  note/folder", a committed Custom Study pick — and skipped for both everyday review
  flows, due-only and "Get grilled" alike.

## 5.8.1

- **Fix: due reviews could trigger a missing-link question, and its live model call
  stalled the review.** "Find missing links" was appended to every AI session
  regardless of type, including the status bar's and "Review due notes"'s due-only
  queue — genuinely scheduled review cards, not exploration. A bridge question is never
  banked (it's a novel connection, not tied to one concept), so it always cost a real
  model call, defeating a due session's own design: every concept in it has already
  been asked before, so in the common case the whole thing should resolve from cache
  with no model call at all. Missing links are now skipped for due-only sessions;
  "Grill this note/folder" still gets them.
- **Fix: the background prefetch that's supposed to hide question-generation latency
  only ever stayed one shallow step ahead.** It fired a single `loadNextBatch()` call
  per card, which advances by at most one batch (2 questions) from one model
  round-trip, then stops — a couple of quick MC/TF answers could outrun that and catch
  up to the buffer, landing back on the same synchronous wait it exists to avoid. The
  prefetch now keeps looping in the background until 4 questions are buffered ahead of
  wherever the student currently is, not 1.
- **Fix: "Bad question" could keep coming back.** It purged the flagged question from
  the cache outright — but that cache entry doubled as the "already asked this, write
  something different" hint passed to the model on the concept's next review. Deleting
  it erased that memory, so a concept whose extracted source text was itself the actual
  defect just regenerated the same broken question again next time it came due. Rejected
  questions are now kept as tombstones (never re-served, hidden from Manage questions)
  instead of deleted, so the model still sees them as "don't restate this."

## 5.8.0

- **Feature: image occlusion, done with local OCR instead of a model.** A note-embedded
  image (a chart, diagram, or screenshot) can now become a real FSRS-scheduled
  question: "what's hidden in the redacted region(s)". An earlier version of this tried
  asking a vision-capable model to *guess* which pixels to redact — dogfooding found
  the boxes landed near but not on their targets, so it never shipped. This version
  runs OCR entirely on-device (tesseract.js) and redacts whatever text it actually
  found, at exactly the box it found it in — no guessing, and no model needed to grade
  it either, so it works in no-key ("From my notes") sessions too. Off by default:
  first use downloads a small (~10MB) recognition engine, cached locally after that; no
  image or note content ever leaves your device. New setting under Advanced: "Image
  occlusion". Desktop only for now.
- **Fix: "Study only untested" could promise a session it couldn't deliver.** That
  count (and the dashboard's "Untested" tile) came purely from mastery records — never
  tested says nothing about whether a note has anything Grill can actually extract a
  question from. A note that's all images and one-word link stubs read as "untested"
  forever, and if enough of a custom-study batch landed on notes like that, the session
  came back with a bare "couldn't find concepts to quiz in these notes" and nothing to
  do about it. Both numbers now exclude notes confirmed to have nothing extractable
  (checked once, only over that bucket, so it stays cheap) — and if image occlusion is
  on, a note's embedded images count as real content too.

## 5.7.3

- **Fix: new material could get starved to zero forever once any real backlog built
  up.** `reserveFreshSlots`'s "Anki-modeled" policy (5.7.0) gave fresh/untested
  material a session slot only if the due/struggling backlog didn't already fill the
  whole session — literal at Anki's daily-review-limit scale, but at
  `questionsPerSession`'s much smaller per-sitting scale (default 5, with
  `MAX_DUE_PER_NOTE` at 4), it took just one or two notes with any backlog to zero
  fresh material out permanently: the backlog it was waiting to clear was itself what
  got reviewed every session, so it never cleared. A note's back half could go
  unintroduced indefinitely. Fresh material now gets a guaranteed floor of at least one
  slot per session (whenever fresh content exists and the "New material share" setting
  allows any at all), so a vault always keeps introducing new content, however slowly.

## 5.7.2

- **Fix: cleared the remaining Obsidian plugin-review cautions.** Removed a couple
  of no-op type assertions, switched a review-grade comparison onto the shared
  `Rating` enum, called `window.setTimeout` (popout-window-safe) instead of the
  bare global, replaced `Vault.delete()` with `FileManager.trashFile()` so
  removing a reference document respects your system-trash preference, and
  built the streak flame icon through Obsidian's own `createSvg()` DOM helper
  instead of raw `document.createElementNS`. Also contained pdf.js's untyped
  `loadPdfJs()` result to a single boundary cast so `any` no longer flows
  through the PDF-extraction code. No user-visible behavior change.

## 5.7.1

- **Fix: the new reference-documents manifest read used the low-level Adapter API
  instead of the Vault API** (`vault.adapter.read`/`.exists` rather than resolving a
  real `TFile` and using `vault.cachedRead`), against Obsidian's own plugin
  guidelines. No user-visible behavior change, just the correct API for reading a
  file Obsidian already indexes as a TFile.

## 5.7.0

- **Changed: how much of a session goes to new material is now a real, visible
  setting, not a silent hardcoded 30%.** The old behavior guaranteed new/untested
  material a fixed slice of every session no matter how large your due/struggling
  backlog was — a rule with no basis in how FSRS or any real spaced-repetition tool
  actually works. Replaced it with the same policy Anki's own v3 scheduler uses (the
  actual reference implementation FSRS was built for): by default, new material only
  gets whatever room is genuinely left after the backlog is served — a backlog that
  already fills the session leaves zero room for new material, reviews win, same as
  Anki's default. Two new settings under "Sessions": **"New material share"** (the
  ceiling on new material's slice, whenever it's allowed to claim any — default 30%,
  now adjustable) and **"Always guarantee new material"** (off by default; mirrors
  Anki's "New cards ignore review limit" override for when you want new material every
  session regardless of backlog size — this plugin's old, only, behavior, now opt-in).

- **Fix: "Multiple choice only" could still serve fill-in-the-blank, true/false, or
  matching questions.** The setting's own logic treated anything-but-free-response as
  satisfying "mc" mode, on the theory that a concept "genuinely can't be posed as a
  single-answer choice" sometimes — in practice that just meant a setting literally
  named "Multiple choice only" silently didn't mean that. It now means exactly what it
  says: every question is real multiple choice, no substitutions, and the model is told
  to rephrase an awkward concept as MC rather than switch format.

- **New: a "Reference documents" upload area right inside Instructions.md.**
  Drop a worksheet, past exam, or official solution PDF onto it (or click to
  browse) and Grill actually quizzes from it — the same idea as attaching a
  file in an AI chat, not a paraphrase of one. Each attached document goes
  through the exact same concept-extraction FSRS scheduling flow a note's own
  text does (not an advisory "keep this in mind" side-channel — that channel
  exists for tone/format only and can't change what a question is *about*, by
  design, the same way persona/preferences can never move a grading verdict).
  A well-structured worksheet's own numbered questions get reused close to
  verbatim, same as they would from a note. Files list as removable chips;
  removing one deletes both the reference and the underlying file. 30 MB per
  file; 300 documents, because this is meant to hold a whole course's worth of
  worksheets, not a single message's attachments — there's no shared per-
  session text budget to exhaust as the library grows, since each document
  only contributes the bounded context of whichever of its own concepts get
  selected for that session, exactly like a note would. Extraction runs before
  a session's own notes are processed, not after — the fresh-content reserve
  that lets never-tested material into a session interleaves candidates by
  note in first-seen order, so a document added after the notes loop was
  always last into that interleave and could lose its reserved slot entirely
  in a vault with many other untested notes, despite extracting correctly.
- **New: PDF text extraction is now cached** (`Grill/pdf-cache.json`, keyed by
  file path + mtime/size), shared between note-embedded PDFs and the upload
  area above. A worksheet embedded in ten notes, or the same PDF re-opened
  across many sessions, now costs one real pdf.js parse total instead of one
  per session per note.

## 5.6.0

- **Fix: the learning map's colours could flatly disagree with its own numbers, and
  with the dashboard.** A note reading 95% could still show up red, because the map's
  colour and its numeric overlay were computed by two different formulas. Colour
  ("Known" vs "Learning" vs "Untested") now matches the dashboard's own stat tiles
  exactly — same three buckets, same coverage-based definition, no separate
  "in-progress" shade with nothing on the dashboard for it to correspond to.
- **Changed: the mastery colour mode is now a continuous gradient**, not a hard
  3-state jump, so the map actually shows gradation in how well you know each note
  instead of an all-or-nothing colour. Routed through Grill's own accent and gold
  tones (not a flat two-colour blend, which barely moved since Known and Learning
  both peg red to max) so it stays vivid instead of reading dull. A genuinely
  "Known" note (durably proven, the same bar the dashboard counts) still gets its
  own gold ring and white outlined text on top of the gradient, so that signal isn't
  lost in the continuous scale.
- **New: a "Known" filter chip** on the map, alongside the existing Due/Untested/
  Learning/Stale/Misconceptions/Stuck/Unlinked chips.
- **Changed: untested notes are grey again** on the map, not orange — grey/dim reads
  as dormant, distinct from any lit, in-progress colour.

## 5.5.0

- **New: export your review log as CSV.** Command palette → "Export review log as
  CSV" writes every concept's raw FSRS review history (per review: when, days
  since the one before it, what you rated it) to Grill/review-log.csv — a portable
  audit trail for the FSRS personalization fit, independent of this plugin's own
  JSON.
- **New: matching questions in no-key sessions.** "From my notes" mode could
  already produce multiple-choice, fill-in-the-blank, true/false, and
  select-all-that-apply questions straight from a note's own structure — matching
  (connect each term to its definition) was AI-only until now.
- **New: missing links by meaning, not just wording.** The lexical search for
  un-linked but related notes can miss pairs that are genuinely connected but
  don't share vocabulary. Turn on "Find missing links by meaning" (Settings →
  Grill, under Find missing links) and Grill also embeds your notes and looks for
  conceptual similarity. Needs an OpenAI or Gemini key, or a local Ollama server
  with an embedding model pulled (`ollama pull nomic-embed-text`); off for
  Anthropic and DeepSeek, which have no embeddings API to call.
- **Changed: missing-link questions are no longer a count you dial in.** However
  many pairs the adjudicator actually confirms as genuinely related show up —
  naturally zero on a session with no real connections, capped only as a sanity
  bound against flooding a session, not a slider to tune.

## 5.4.0

- **New: "Your arc" on the progress dashboard.** A short, synthesized read on how
  you've actually changed over time, not just another stat readout: what used to
  trip you up and doesn't anymore, what's still recurring, and one sentence naming
  a genuine shift if there is one. Stays quiet until you've studied on at least 3
  separate days (thin evidence, nothing honest to say yet), then refreshes every 3
  study days after that. Only ever looks at your already-computed misconception
  counts and past session headlines, never raw note text, and only runs once at
  Obsidian launch, gated behind a cheap local check — never on a timer, never just
  from opening the dashboard, so it costs nothing on the launches where there's
  nothing new to say. An existing vault's real history is backfilled from its own
  past sessions the first time, so upgrading doesn't mean starting the 3-day clock
  from zero.
- **Changed: "Concept coverage" now groups by folder, not by individual note.**
  With the learning graph already covering the granular per-note view, this reads
  better at a broader stroke — a chapter's overall shakiness, not 100+ individual
  notes competing for a handful of slots. Lists every folder now (previously
  silently capped to 6 with no indication more existed), in natural reading order
  (Chapter 1, 2, ... 12, not sorted by shakiness), with a "Show N more" past 10 so
  a genuinely large vault's dashboard doesn't build hundreds of rows up front.
  Two differently-located folders that happen to share a name no longer get merged
  into one misleading row.
- **Fix: long "resolved"/"beaten" misconception lists rendered as one giant
  comma-joined sentence** instead of a readable list. Both the arc's Resolved
  section and the existing "What you keep getting wrong" card's Beaten line now
  render one row per item, capped and expandable like everything else on the
  dashboard.
- **Fix: renaming a note left its mastery, concept, and misconception history
  silently attributed to the old name** until something happened to re-touch it —
  Grill had no listener for Obsidian's own rename event at all. Now migrates all
  three the moment the rename happens. A folder move alone (basename unchanged)
  never needed this: folder grouping is resolved fresh on every dashboard render,
  not cached.
- **Fix: the review heatmap's columns were a fixed 15px wide** regardless of how
  wide the panel actually was, so most of a comfortably wide dashboard sat empty
  next to a small cluster of squares in the corner. Columns now fill the available
  width.
- **Changed: "View your progress" is a full button now**, matching the dashboard's
  other calls to action, not a small underlined text link easy to miss next to the
  arcade-styled buttons around it.

## 5.3.3

- **Fix: multiple-choice, select-all, and matching answer options showed raw
  markdown/LaTeX source instead of rendering it.** The question stem itself
  always rendered properly (`$\dfrac{1}{\sqrt{n}}$` as an actual fraction);
  the choice buttons underneath it didn't, printing the literal `$...$`
  source instead — visible on any math-heavy note. Choices now render
  through the same path as the question text.

## 5.3.2

- **Fix: the duplicate-filename warning renagged on every single Obsidian
  reload.** If two of your notes share a name (Grill tracks progress by
  filename, not folder — see the warning's own text), it now only warns again
  when the actual list of collisions changes, not every time the plugin loads.
  Rename the notes it flagged, or wait it out; it stays quiet either way once
  it's told you once.

## 5.3.1

- **No functional change.** Rewrote the plugin description (what shows in Obsidian's
  in-app community-plugin browser) to lead with "your own AI key, or none at all"
  instead of burying BYOK at the end of the sentence, and reordered the README's
  feature list to lead with the same. Cut as its own release because the in-app
  description only refreshes on a new version, not on a `main` commit.

## 5.3.0

- **New: Grill can now fit FSRS's scheduling weights to your own memory, not just the
  library's population-wide defaults.** Settings → "Personalize FSRS to your own
  memory" (or the **Optimize FSRS parameters** command) replays your own logged review
  history through the same maths Anki's own FSRS optimizer uses, entirely on-device —
  needs at least 400 real reviews before there's enough signal to fit against, and
  never installs a fit that doesn't actually beat the defaults on your own data.
- **New: a concept that keeps failing (a "leech") now genuinely resurfaces less
  often**, not just a passive "Stuck" tag on the graph with no effect on scheduling.
  Each consecutive miss while already flagged a leech widens its relearn gap, so a
  handful of stubborn concepts stop competing for session slots at the same cadence
  as an ordinary miss.
- **New: "True retention" in the session debrief** — your actual pass rate on real
  (non-first-exposure) reviews, next to your Review Frequency target, so you can see
  whether the schedule is actually delivering the retention it promises instead of
  just trusting the FSRS maths in the abstract.
- **New: concepts from the same note spread their due dates apart.** Same-note
  concepts are more likely to be forgotten together than unrelated ones, so at
  session end Grill now spreads a note's own concepts across their fuzz windows on
  top of the vault-wide day-balancing every rating already did.
- **New: "Light review days."** Settings → toggle any weekday you'd rather Grill went
  easier on; it steers newly-scheduled reviews off that day toward an
  equally-uncrowded one nearby, without a hard cap that would just push the backlog
  elsewhere.
- **New: "Rebalance upcoming due dates" command**, for recovering from a pile-up a
  big import or a long study break can leave in the future queue — re-smooths
  day-crowding against a clean slate without touching what's already due.

## 5.2.3

- **Fix: a direct `.style.display` assignment flagged as an error by Obsidian's plugin
  review** (`obsidianmd/no-static-styles-assignment`). The Custom Study commit button's
  show/hide now toggles a CSS class instead.

## 5.2.2

- **Fix: "Your progress" always showed 0% accuracy**, even with a real answer history.
  It summed the note-level `correct`/`partial`/`incorrect` counters, which turn out not
  to be reliably kept in sync — concept-level scheduling (concepts.json) is the counter
  that's actually written and verified on every graded answer. Accuracy now sums that
  instead, the same ground truth "due now" right next to it already reads.
- **Fix: the Custom Study checkbox list clipped mid-row when collapsed**, cutting a
  section label (e.g. "Folders") off mid-word at a fixed height regardless of how much
  content a given vault's list actually has. Faded out instead of hard-clipped, so a
  partial row reads as "there's more" rather than as broken rendering.
- **Change: the Custom Study "Untested" checkbox is now "Study only untested"**, so it
  reads as a different control from the map's own "Untested" filter chip below it — the
  two do different things (session scope vs. what the map draws) but sat close enough
  with the same label to read as a duplicate.
- **Change: the Custom Study dropdown caret is a triangle (▾), not a chevron (⌄).**
- **Fix: two regex lookbehinds broke on iOS before 16.4** (Obsidian's plugin review
  flags this as an error, and Grill isn't desktop-only). One was introduced by this
  same release's embed-misparsing fix; the other was in the 5.2.0 read-aloud language
  splitter. Both rewritten to the same effective behavior without lookbehind.

## 5.2.1

- **Fix: one heavily-studied note could dominate a whole session.** Due/struggling
  concepts were interleaved fairly across notes per round, but with no ceiling on
  any single note's total — so a note whose concepts all matured to due together
  (e.g. a dozen concepts bulk-studied from one dense note in a single sitting)
  could still end up supplying most of a session once thinner notes ran out.
  Capped to 4 concepts per note per session; the rest simply wait for the next one
  — nothing is dropped, it just spreads out instead of piling up.
- **Fix: an image embed could be picked up as a wikilink term.** `![[screenshot.png]]`
  was only skipped when it was the entire line; sitting anywhere else in a line
  (e.g. "...and we know ![[Screenshot ....png]]"), it parsed as an ordinary
  `[[wikilink]]`, and a plausible-looking filename could pass the auto-term filter
  and become a real scheduled concept with no actual content behind it.

## 5.2.0

- **New: read a question aloud.** A speaker button next to each question uses the
  browser's built-in text-to-speech — no API key, no network call. Detects the
  question's language per sentence/quoted span (via `franc`, a real trigram-based
  language detector, not a hand-rolled word list) so a translation-style question
  embedding a foreign phrase switches voices mid-question instead of guessing one
  language for the whole thing. Auto-picks the best-quality installed voice for
  whatever's detected; Settings → **Read-aloud language/voice** let you pin either
  instead of auto-detecting.
- **Change: a concept's question is now written once and reused verbatim on every
  later review, permanently — removed the setting that used to write a fresh
  variant once a calendar day had passed.** That behavior reliably drifted the
  actual content of the question over time, not just its phrasing — a real problem
  on precision material (an exact grammar rule, a specific number) where a
  "fresher" variant could land as a different, sometimes wrong, question. The
  model now only ever writes a question for a concept that doesn't have one yet.
  Due reviews are also faster and cheaper as a result: a review session no longer
  shows a "writing your questions" / model-reading step at all when every target
  already has a cached or authored question, which is the common case now.
- **Fix: a due session over 200 questions silently dropped the rest of the
  backlog.** The "not a real cap" safety ceiling behind "Review N due now" was
  itself a real cap for anyone with a bigger backlog than that (missed a couple
  weeks, or a large vault) — raised well past any real due count.
- **Fix: the progress bar broke on a long due session**, drawing one sliver per
  question with a fixed gap between them — at 100+ questions the gaps alone
  overflowed the bar's width. Now buckets into a fixed number of segments,
  colored by the worst result in each.
- **Fix: the learning map became an unreadable mass on a large vault.** Its
  filter chips (Due, Learning, Stale, Misconceptions, Stuck, Unlinked) and the
  Scope picker used to only dim non-matching notes while still drawing and
  laying out every one of them — harmless at a few dozen notes, useless at
  hundreds. Both now redraw the map from just the matching notes.
- **Fix: a note's cached known/learning/untested status could silently go stale**
  relative to its actual concept data — e.g. reading "Untested" on the map's own
  filter despite the note having real, even already-graded, concepts, because an
  older interrupted session (or an older plugin version) never got the chance to
  refresh it. Now self-heals from the ground-truth concept data every time the
  map renders.
- **Removed "Notes considered per session"** as a manual setting — the
  auto-selected note pool for an unscoped session now scales automatically off
  "Questions per session" instead of a separate number to reason about.
- **"Get grilled" is now unconditional** — it always starts the engine's own
  best mix of due and fresh material, regardless of anything ticked elsewhere
  on the screen, and never relabels itself based on ambient state. Scoping a
  session (by folder, tag, current note, or untested) moved into its own
  **Custom study** card below it — collapsed by default, with its own preview
  and its own "Study N selected" button, so choosing a scope is a deliberate,
  separate action with a visibly different outcome, not a config screen the
  main button quietly inherits. Matches how Anki (Study Now vs. a separate
  Custom Study/Filtered Deck flow) and obsidian-spaced-repetition (a wholly
  separate review-everything command) both keep the default, algorithm-picked
  path protected from accidental scope-narrowing.

## 5.1.0

- **New: edit a cached question instead of only ever deleting it.** A pencil on the home
  screen (next to "Review N due now" — present once you've reviewed anything at all, even
  at zero currently due) opens **Manage questions**: every AI-generated or no-key cached
  question, grouped by note, searchable, and collapsed to a one-line preview until opened.
  Editable in place: question text, expected answer, hints, rubric, and — for
  multiple-choice, select-all, and match questions — the full choice/pair list (add,
  remove, re-mark correct), not just their text. Saving never resets that concept's
  schedule or mastery, the same as editing the source note doesn't. Delete is here too,
  alongside the existing in-session "Bad question" flow. Doesn't cover questions you
  wrote yourself in a `> [!grill]` callout — those are plain text in the note, so edit
  them there directly.

## 5.0.2

- **Fix: wikilinks inside a question, hint, answer, explanation, or debrief
  rendered broken.** The shared markdown-render helper hardcoded Obsidian's
  `sourcePath` (what `[[links]]` resolve relative to) to `""`, so a
  `[[note]]` link in authored or AI-generated content resolved as if it were
  written at the vault root — breaking the moment the target note wasn't
  uniquely named there, which is most vaults with subfolders or duplicate
  basenames. Every call site now passes the actual source note's path.
- **Authored `> [!grill]` callouts can now be multiple-choice or
  select-all-that-apply**, not just write-in or (as of 5.0.1) true/false.
  Add a `> choices: A, B, C` line; if `> A:`/`> answer:` names exactly one
  of them it renders as multiple-choice, two or more as select-all. An
  answer that doesn't cleanly resolve to the listed choices falls back to
  the regular free-text box rather than rendering a broken button set.
- **Fix: a `> [!grill]` callout nested inside another callout (extra leading
  `>` from Obsidian's own nesting) was silently read as plain prose and
  never became a question at all.** Parsing now accounts for any nesting
  depth.

## 5.0.1

- **Fix: authored Vero/Falso (true/false) questions rendered as a free-text
  box instead of True/False buttons.** A hand-authored `> [!grill]` callout
  never carried a question-type at all — only LLM-generated questions were
  ever tagged `"tf"`, so every authored callout fell through to the generic
  write-in-the-box render regardless of how it was phrased. An authored
  callout whose answer is exactly Vero/Falso/True/False (case-insensitive)
  is now detected and rendered as the fixed True/False button pair, same as
  a generated true/false question gets.

## 5.0.0

- **Sessions no longer collapse onto one note.** The concept picker's daily
  new-concept cap sliced the untested pool before round-robining it across
  notes, not after — and since that pool arrives already grouped by note
  (with the note you just missed sorting first, having just been
  prioritized), the slice could be entirely one note's concepts before
  interleaving ever got a chance to mix anything in. A scoped "Untested"
  session, or the very next session after a miss, could end up drilling a
  single note end to end while every other untested note in scope sat
  untouched. Interleaving now runs before the daily cap is applied, so the
  cap is spent round-robin across every note with fresh material, not
  front-loaded onto whichever one happened to sort first.
- **Every question now says why it's showing up.** A small tag next to the
  note chip — New, Review, Missed 13m ago, Overdue 2d — computed from the
  same scheduling data driving selection, so a concept resurfacing minutes
  after a miss reads as the schedule working, not a bug. Suppressed for
  bridge/routed/contagion questions, which already explain themselves in
  plain language, and during a redo, where nothing is really "due."
- **"Multiple choice only" now actually holds, everywhere a question can
  come from.** It only ever reached fresh AI generation as a soft prompt
  hint the model could quietly ignore, was never wired into no-key ("From
  my notes") generation at all — which kept producing mostly
  fill-in-the-blank regardless — and wasn't checked on cache reuse, so a
  variant banked before switching to MC (or from an abandoned earlier
  session) could keep getting served indefinitely. Fixed at the source: AI
  generation now hard-rejects a plain free-response answer under "MC only"
  and retries once with that reason fed back; no-key generation converts
  every eligible definition instead of a throttled one-in-three; and cache
  reuse now checks a banked question's format against the current setting
  before serving it.
- **Onboarding now asks how you want to study, before it becomes a dead
  end.** A fresh install defaults to AI questions + AI grading, but
  onboarding never asked about a key — click "Get grilled" with none set
  and you hit a Notice telling you to go find the no-key option yourself.
  Onboarding now asks AI-powered vs. fully offline as a real first step
  (still defaults to AI if you don't touch it), and the dead-end Notice
  itself, for anyone who still hits it, now has a one-click "switch to
  no-key mode" link instead of just instructions.
- **Settings: fewer no-ops, less scroll.** "Careful grading" and "Send
  images to the model" used to show unconditionally and silently do
  nothing under self-grading or no-key questions respectively — now gated
  to the mode they actually affect. A new "Show advanced settings" toggle
  (off by default) also moves ten rarely-touched tuning/maintenance
  settings — careful grading, coverage weighting, reuse-across-days, cache
  clearing, missing-link bridges, and a few others — out of the default
  flat scroll, so a first pass through Settings isn't ~30 options deep.

## 4.9.0

- **"Bad question" now works after answering too, not just before.** The pre-answer
  version ("wrong, broken, or nonsensical — delete it and move on") only ever
  covered a question you'd already answered, undoing a grading decision has to
  contend with the FSRS state it already updated. Added the after-answering
  version on both grading paths: the AI-graded feedback screen (next to "Mark
  correct") restores the concept to its exact pre-answer snapshot, undoes the
  note-level counters/misconception tally, and purges the cached question so it's
  never served again; self-grade's reveal screen (before you rate yourself) needs
  no restore since nothing's scored yet, so it's the same simple delete as the
  pre-answer version.
- **Reworked question-cache reuse from a shown-count to a same-day rule.** "Reuse
  generated questions" used to be a 0-10 count of literal repeats before a fresh
  variant was written, with no connection to whether reusing the same text
  actually made sense at that point. Replaced it with a real rule: a same-day
  re-show (the FSRS relearn loop after "Again", or reviewing a concept twice in
  one sitting) still reuses the cached text, since that's a genuine "you just saw
  this" repeat, not a memory test — but once a calendar day has passed, a due
  concept always gets a freshly written question, because recognizing the
  identical sentence you read days ago isn't a real test of recall. The old
  setting is now a single toggle, "Reuse questions across days" (off by default),
  for anyone who wants to trade freshness for fewer model calls. Existing
  installs with the old setting maxed to "Always reuse" migrate straight into
  that toggle; every other value adopts the new same-day-only default.

## 4.8.0

- **Reasoning models no longer default to `reasoning_effort: "low"`.** Every
  OpenAI reasoning-model call (gpt-5/o-series) — question generation, grading,
  "Explain this", debriefs — was quietly capped at "low" effort to save on
  latency and cost. That's exactly the corner not to cut on the output people
  actually judge Grill's answers by, so "medium" is now the default across the
  board; nothing currently opts back into "low".
- **"Explain this" and the session debrief now honor your study preferences.**
  Both `explainQuestion` and `debriefSession` never received the Preferences
  text from Instructions.md at all — only persona did — so a preference like
  "write explanations in English" silently had no effect on either. Fixed, and
  grading's own prompt used to explicitly tell the model to ignore any
  preference "about how questions are worded"; narrowed that so a language
  preference always applies to feedback text, since it never affects the verdict.
- **Explanations, feedback, and debriefs no longer default to the note's own
  language.** Added an explicit language rule to each of those prompts: honor a
  stated preference, otherwise match the language persona/preferences are
  written in, and never switch to the note's source language just because the
  note happens to be written in it — actively backwards when the note is itself
  material for learning that language.
- **A light hint no longer stalls stability growth.** A correct answer that
  used any hint at all, even tier1's one-sentence conceptual nudge, was capped
  at FSRS rating "Hard" — the same penalty as revealing the full underlying
  concept. That made a note read "struggling" far longer than it should for
  anyone who leans on a light nudge. Only tier2+ (the actual concept, or a real
  step toward the answer) counts as assistance strong enough to cap now.

## 4.7.0

- **Migrated FSRS scheduling to `ts-fsrs`** (open-spaced-repetition's reference
  implementation — what Anki's own FSRS support and obsidian-spaced-repetition are
  built on), replacing Grill's hand-rolled FSRS-4.5 port. That port had already
  drifted from the current spec: a stale `init_difficulty` formula, a missing
  "linear damping" fix in `next_difficulty`, and default weights frozen at whatever
  FSRS-4.5 shipped with. Existing stability/difficulty values need no conversion —
  both mean the same thing across FSRS versions, only the update formulas changed,
  so old values simply continue forward through the new ones on next review.
  Grill's own interval/fuzz load-balancing (`optimalInterval`/`fuzzInterval`) is
  untouched — that's Grill-specific behavior the library doesn't do.
- **The same-day "Again" relearn buffer is now stability-scaled, not a flat 10
  minutes.** Rides on the library's real short-term-stability formula (triggered
  whenever a review happens on the same calendar day) instead of a constant that
  was only an approximation of it. A concept still barely holding on after a miss
  gets shown again almost immediately; one that retained more of its prior strength
  gets a bit more room — always same-day, never the multi-day intervals
  `optimalInterval` produces.
- **Bad questions now get one shot at a fix before being dropped.** A generated
  question that fails validation (or never comes back at all) triggers one bounded
  retry with the specific rejection reason fed into the model's next attempt,
  instead of silently dropping it and shrinking the session. Capped at one retry
  round total, so a persistently bad target costs at most 2x calls, never spirals.
- **The status bar's due-count no longer goes stale between sessions.** It used to
  only refresh at session-lifecycle moments (answering, starting, ending), so
  editing a note — a new `[!grill]` callout, a changed entry — left the ambient
  count wrong until you next started a session touching that note. A debounced
  hook now re-extracts just the edited file's concepts on save. (Evaluated and
  deliberately scoped down from a full Dataview-style incremental vault index:
  Grill's extraction is cheap local parsing triggered per-session, not Dataview's
  arbitrary live queries over an entire vault, so indexing everything continuously
  isn't warranted — only the one file just edited needs it.)

## 4.6.0

- **Added a "Multiple choice only" question format option.** Question formats was
  previously Write-only or Mixed — Mixed rotates through mc/blank/tf/multi/match/write
  by a fixed, deterministic schedule (not the model's own discretion; see 4.5.x notes
  below on why), which meant there was no way to actually get every question as
  multiple-choice, no matter what you asked for. This adds it as a real third mode:
  Settings -> Question formats -> "Multiple choice only".
- **Fixed the Instructions note overpromising on format.** Its own template told you
  to write format preferences ("question style, format, difficulty, strictness") as
  plain sentences there — but format is enforced in code (the fixed rotation above),
  not left to the model, so a prose instruction like "only multiple choice" could
  never reliably stick. The template now says so directly and points at the real
  control (Settings -> Question formats), while making clear style/difficulty/
  strictness genuinely are honoured from prose, unlike format.

## 4.5.7

- **Fixed a wrong-answer loop on content-dense notes.** A concept marked "Again" was
  scheduled `dueAt` to the exact instant it was answered — "immediately due again" —
  so it was due the moment ANY new session opened, however soon that was. Session
  picking always drains the due bucket before untested material, so a handful of early
  misses on a long note (a multi-tense drill sheet, a big vocabulary list) could
  dominate every session's opening questions indefinitely, in the same order, while
  the note's untested majority never got a look-in. "Again" now gets a short (10
  minute) relearning buffer instead of a zero-day one, same as it always has for every
  other rating.
- **Raised the per-note concept cap from 80 to 200.** A note past the cap has its
  trailing content permanently invisible to the scheduler, no matter how many sessions
  run. 80 was already a raise from an original cap of 12 for the same reason: a real
  hand-authored `[!grill]` drill sheet can exceed it on its own.

## 4.5.6

- **Sessions now surface genuinely due notes instead of stale ones.** Which notes got
  picked for a session leaned on the note-level mastery cache, which only refreshes
  when that note is next answered — so in a large, actively-studied vault, a note
  whose concepts had since become due could stay stuck in low-priority rotation
  indefinitely, because the one thing that would surface it (getting picked) never
  got the chance to run. Session picking now checks live concept data instead.
- **Fixed a possible double-submit on fast keyboard input.** Pressing Cmd/Ctrl+Enter
  twice quickly (or key-repeat) on a free-text answer could fire two grading calls
  for the same answer and double-count it toward your stats.
- Fixed a PDF-embed edge case where several failed/corrupt PDFs in one note could
  bypass the per-note parse cap instead of being bounded by it.
- Fixed hand-written `[!grill]` callouts silently losing, or misfiling into the
  answer, a rubric that wrapped onto a second line.
- Fixed a rare case where two different concepts on the same note could collide onto
  the same internal id, silently dropping the second instead of scheduling it.
- Fixed a perfect-session confetti burst that could keep animating briefly after the
  session pane was closed.
- Two notes sharing the exact same filename in different folders now resolve
  predictably instead of arbitrarily, and Grill warns on startup if your vault has
  any such pair (it tracks progress by filename, not folder).

## 4.5.5

- **Regenerated questions actually write something new now, not just a new model call.**
  Every question call is stateless — the model has no memory between calls — so when a
  concept came up for a fresh variant (after "Reuse generated questions" was exceeded, or
  on first exposure), it had no idea what it had already written for that concept and
  would often land on nearly the same phrasing again, especially for narrow concepts (a
  single formula, a single term) with only one obvious way to ask about them. The model
  is now shown its last few questions for that concept and told to write a genuinely
  different angle, with a second, code-side check that catches near-duplicates even if it
  doesn't comply — those get folded back into the existing variant instead of adding a
  near-identical one to the rotation.
- **Missing-link ("bridge") questions get the same fix.** These aren't cached for reuse
  like normal questions, so a note pair that got suggested but wasn't reached before the
  session ended had no memory at all and could get an equally repetitive question the
  next time it resurfaced. It now remembers the last one it asked and passes that along
  too.
- Removed a "connections" question mode left over from an earlier, since-removed feature
  — it had full prompt-building logic but nothing in the app ever triggered it.

## 4.5.4

- **Hitting the daily new-concept limit no longer looks like a broken vault.** With the
  new 20/day cap (4.5.3), studying one note to the limit and then opening a second,
  never-quizzed note would come back empty with "couldn't find concepts to quiz — add
  bold terms, headings…" — advice that's flat wrong, since the concepts are fine and
  just gated by the daily limit. That case now says so plainly: you've hit today's limit
  of N new concepts, come back tomorrow or raise it in Settings.
- **"Weak prerequisite" flags are honest again.** After the note-status change in 4.5.3,
  a note counted as resting on a "shaky foundation" whenever a prerequisite was merely
  still-in-progress — not actually being missed. The prerequisite checks (the map's
  known-but-shaky signal and first-question difficulty seeding) now look at whether a
  prerequisite has genuinely been missed, so a foundation you're steadily learning no
  longer reads as shaky.

## 4.5.3

- **Notes you'd started studying no longer show as "Untested."** A note's status is
  rolled up from its concepts, and any note not yet at full "known" coverage was
  collapsed into the same grey "untested" bucket as notes you'd never touched. That
  meant the "Untested" filter served up concepts you'd already been quizzed on, and the
  Untested count didn't drop after a session. Now a single answered concept moves a note
  to "Learning" (red); only genuinely never-quizzed notes stay grey. The filter and the
  count finally mean what they say. On upgrade, notes you've partly studied turn from
  grey to red — that's the corrected state showing through, not a regression.
- **The graph shows a percentage on each concept by default.** The numeric overlay
  (off / percent / letter) used to default to off. New installs now start on percent,
  and existing installs are moved to it once on upgrade. Prefer a clean graph? Switch it
  back under Settings → "Colour by" and your choice sticks.
- **New material is capped at 20 fresh concepts per day by default** (was uncapped). An
  uncapped queue lets a large vault flood your review backlog faster than you can
  actually work through it — the classic spaced-repetition burnout. 20/day is a saner
  default; set it back to 0 under Settings for no cap. Existing installs move to 20 once
  on upgrade, then respect whatever you pick.

## 4.5.2

- Fixed the note-image shown in "Explain this" being effectively random: it used to
  grab the first image embed in the note by document order, with no relation to the
  actual question. Now the model is shown the note's images and asked which one (if
  any) actually matches this specific question — "" for the common case of none,
  instead of an arbitrary unrelated diagram or screenshot.
- Fixed that image not being clickable to enlarge: it was a plain `<img>` tag, which
  has none of Obsidian's native click-to-zoom wiring. Now rendered as a real embed
  first (so zoom works like anywhere else in the vault), only falling back to a plain
  tag if that embed fails to hydrate.

## 4.5.1

- Fixed a plugin-review failure: the off-screen scratch element used to test-render
  Mermaid diagrams (added in 4.5.0) set its styles directly instead of through a CSS
  class, which the Obsidian review linter flags as unsafe regardless of how static the
  values are. Moved it to a real class.

## 4.5.0

- **"Explain this" can now draw a diagram and show your own images.** When a diagram
  would actually clarify the concept, the explanation includes a small Mermaid flowchart
  alongside the usual three fields — grounded in the note, not decorative, and dropped
  silently if it fails to render rather than showing broken output. If the note itself
  embeds an image, up to two of them are pulled in alongside the explanation too — your
  own diagram or screenshot, not a generated one, resolved directly from the vault
  rather than through Obsidian's embed renderer (which doesn't reliably hydrate embeds
  inside a custom view).

## 4.4.2

- "Untested" on the map no longer jumps straight into a session on click. It now
  selects the scope instead — highlights on the map, "Get grilled" becomes "Grill N
  selected" — the same choose-then-commit flow the Scope checkboxes already use.
  Click again to revert to the whole vault.

## 4.4.1

- Fixed three different "due" counts disagreeing at once (e.g. 17 on the start screen's
  "Review due now" vs. 21 in the status bar): `dueFiles` — which picks the actual notes
  for a due session, the "Scope: Due" option, and the start-screen button's count — was
  reading the note-level `mastery.dueAt` rollup, a cache only refreshed when a note is
  next answered. A note whose concept became due since its last visit could silently
  miss it. Rewrote it to compute live from concept data directly, the same way the
  map's own due-highlighting already did correctly.
- "Untested" is now a plain chip identical to Due/Learning/etc. (no count in the label,
  no distinct border color), positioned right after Due instead of a visually distinct
  chip before it.

## 4.4.0

- **"Mark correct."** When the deterministic or AI grader gets one wrong, a quiet
  "Mark correct" button next to the verdict badge fixes it properly: the concept's
  FSRS schedule is restored to its pre-answer state and replayed as a correct answer
  (not just relabeled), note-level stats and any misconception tally are corrected too,
  and the session summary/debrief reflect the fix. Only offered right after the answer
  that produced it, and only for AI/deterministic grading — self-grade mode's own
  Again/Hard/Good/Easy is already the ground truth, nothing to override.
- Fixed "Grill N untested" (4.3.0) rendering as a big banner above the map's filter
  chips instead of sitting in that row as a small chip like the others.
- "Get grilled" now reads **"Grill N selected"** once you've ticked a folder/tag/note
  in Scope, so the button says what it's actually about to do instead of a generic
  label that looked the same whether or not a scope was active.

## 4.3.0

- **"Grill N untested"** on the map: a one-tap button that starts a session over every
  untested note, vault-wide (not just whatever's rendered on a possibly-capped graph).
  Unlike the filter chips next to it, which only highlight matching notes in place, this
  one leaves the map and starts quizzing.

## 4.2.1

- Fixed the verdict flame icon (4.2.0) failing Obsidian's plugin review: it was set via
  `innerHTML`, which the reviewer flags as unsafe even for fully static, hardcoded
  markup. It's now built as real SVG DOM nodes instead of an HTML string.
- Fixed "select all that apply" questions restating their own options as a numbered
  list inside the question text, duplicating the same options shown right below as
  clickable buttons — looked like the question was listed twice because it was. The
  generation prompt now explicitly says not to, with a cheap deterministic check
  dropping any question that does it anyway.

## 4.2.0

- **A real Grill icon on the verdict badge**, replacing the generic Lucide circle-check/
  circle-x every other app uses: a small pixel flame (same crisp-block technique as the
  hero art), one shape, colored per verdict. No pill background on any verdict anymore —
  the flame itself carries the color now, so a tinted background behind it was redundant.
- Fixed the "select all that apply" and matching question types' feedback: a wrong
  answer used to just repeat the full correct answer a second time (already shown right
  below in "Expected answer"), which read as two parts of the screen disagreeing rather
  than one useful diagnosis. It now names exactly what you picked that didn't belong and
  what you missed, for free, no LLM call.

## 4.1.0

- **Using a hint now caps the rating at Hard.** A correct answer reached only after a
  hint was real assistance, not independent recall — previously it scheduled exactly
  like an unassisted correct answer, identically to the "how sure are you?" confidence
  gap this closes the same way, but unconditionally (no setting needed).
- **No-key and self-authored (`> [!grill]`) questions can now reach "hard" difficulty**
  and therefore earn an Easy rating on a well-established concept, matching how
  AI-generated questions already work. Previously every no-key/authored question was
  hardcoded to "medium" forever, regardless of how solid the concept was.

## 4.0.1

- The "Correct" badge no longer has a tinted pill background — it read as a generic
  "AI-generated app" cliché; it's now an understated icon + label, while partial/
  incorrect keep the tinted pill.
- **"Explain this" now works on correct answers too**, not just wrong ones — sometimes
  you want the fuller "why" even when you got it right.
- Renamed the "The rule" field to "Key concept": not every question has a rule (plain
  factual recall doesn't), so the label was overspecific for what the field actually
  covers.
- The session debrief's "To review" list now links each concept's note inline as a
  real `[[wikilink]]` in parentheses, instead of a separate chip after the text.

## 4.0.0

- **Redesigned the feedback screen.** The verdict is now a colored badge with an icon
  instead of a plain text line, and "your answer" plus the grader's feedback sit
  together inside a bordered card. The expected answer and "Explain this" now live in
  a second card underneath — real visual grouping instead of one long stack of
  undifferentiated text.
- **"Explain this" now returns three short, labeled parts** — What went wrong, The
  rule, and an Example — instead of one 2-4 paragraph block of prose, so a fuller
  explanation reads as a structured breakdown instead of a wall of text.

## 3.9.0

- **Editing a note no longer resets its scheduling.** Previously, any change to a
  concept's tested text (even a typo fix) wiped its stability, difficulty, and streak
  back to "never tested" and forced it due immediately. Editing your own notes is your
  call, not a signal to distrust your prior recall of them — a content change now only
  updates what's asked next time; your schedule for it is untouched.
- **A guessed-but-correct answer can now land as "Hard."** In AI-graded mode, a correct
  answer previously could only ever be scored Good or Easy — there was no way to record
  "I got it right, but I was guessing," unlike self-grade mode's native Again/Hard/
  Good/Easy buttons. With the "how sure are you?" confidence check on, a correct answer
  you rated "Guessing" now earns Hard instead, a smaller stability gain reflecting the
  shakier recall.
- Concepts now log raw review history (elapsed time + rating per review) going forward.
  Not used by anything yet — groundwork for eventually fitting FSRS's scheduling
  parameters to your own review data instead of the fixed global defaults.

## 3.8.1

- Fixed "Explain this" (3.8.0) leaking internal grading jargon into the explanation
  text itself — a stray `verdict: partial` line, or a bare `misconceptionTag` value
  like `auxiliary_choice_reflexives` with no label at all. Caused by reusing the
  grader's own system prompt to ride its prompt cache; it now has its own prompt
  (losing that cache hit, which is the right trade) plus a defensive filter for
  either leak shape.
- "Explain this" now shows a specific, staged status ("Reading your answer and the
  note...", then "Writing an explanation...") instead of a static "Explaining..."
  frozen for the whole wait.

## 3.8.0

- **"Explain this."** When the feedback, hints, and expected answer on a wrong (or
  skipped) answer still don't clear things up, an "Explain this" button on the feedback
  screen gets a fuller, grounded explanation without leaving Obsidian — one contextual
  call using the question, your answer, and the note itself, not a chat. Needs an LLM
  configured; hidden otherwise, and independent of your question/grading mode settings,
  since this is exactly the rescue path for a stuck local-questions or self-grading user
  who has a key configured.

## 3.7.2

Cleanup only, no behaviour change — addresses warnings from the Obsidian plugin
review that had degraded the listing to "Caution":
- Replaced four `:has()` CSS selectors (flagged for potential selector-invalidation
  performance cost) with plain classes set at render time, since in every case the
  condition was already known in JS when the element was created.
- Removed three unnecessary type assertions and one unhandled/floating promise.

## 3.7.1

- **"End session for now."** A long due queue (50, 100+ questions) had no way out
  short of closing the pane outright — which actually saved your progress, but gave no
  confirmation or summary, so it read as abandoning it. This link, shown next to the
  note name on every question and feedback screen, closes out the session normally
  (session note, summary, debrief) using whatever you've answered so far; the rest
  just stays due for next time.

## 3.7.0

- **Accurate "due" counts.** The status bar, dashboard, and start-screen "Review due
  now" button all counted notes with at least one due concept, not the concepts
  themselves — a note due on its earliest concept but sitting on several due ones
  showed as 1 while the queue it launched quizzed all of them. All three now show the
  real number of concepts about to be reviewed.
- **"Bad question."** Every AI-generated question now has a "Bad question" button next
  to "I don't know": a wrong, broken, or nonsensical question gets deleted from the
  cache for good (a fresh one is generated next time), doesn't count as an answer, and
  doesn't touch that concept's schedule. Previously a bad cached question could keep
  rotating back into review indefinitely.

## 3.6.0

- **Load-balanced review scheduling.** Fuzzed due dates now prefer whichever day
  within the jitter window already has the fewest reviews landing on it, instead of
  picking randomly — spreads review load across days instead of just avoiding an
  exact same-day pileup.
- **Keyboard shortcut**: Enter/Space now advances past the feedback screen once
  you've been graded, instead of needing to click "Next question" every time.

## 3.5.0

- Faster-feeling sessions: the loading screen between questions and while grading now
  only appears if the wait actually runs past a third of a second, so a quick response
  never flashes a loading screen just to immediately swap it away again. When it does
  show, it now names what it's actually writing a question about instead of a generic
  "just a moment."
- Submit, Next, and the other answer-submission controls now give instant feedback the
  moment you click (or hit Cmd/Ctrl+Enter) instead of nothing happening until the
  response comes back, and can no longer be double-clicked into a duplicate submission.

## 3.4.0

- **Reads embedded PDFs.** A `![[worksheet.pdf]]` embed now gets its text pulled in and quizzed on
  like any other note content, via Obsidian's own PDF engine — no new dependency, no bundled
  worker. Worksheet-style PDFs get chunked on their own numbered items ("Question 7", "Problem 3")
  when detectable, one concept per exercise, instead of arbitrary fixed-size slices; AI mode also
  now actively prefers reusing a PDF's own question wording and worked solution over inventing a
  new one, when the source material already has one.
- Fixed a real crash: any prompt-bound text got hard-truncated at a fixed character count, which
  could split a Unicode character in half (common in PDF-extracted math notation, e.g. italic
  variables like 𝑌, 𝑃, 𝐺) and corrupt the request, surfacing as an opaque "failed to parse JSON"
  API error. Truncation is now surrogate-pair-safe everywhere it happens, and one redundant,
  overly-tight cap was removed rather than widened, trusting content that's already been sensibly
  chunked upstream instead of cutting it again.
- Fixed a misleading error when a specifically-picked note or folder came back empty: it used to
  say "no markdown notes in this vault" even when the real cause was the selection sitting outside
  Grill's configured folders. Now says so directly.

## 3.3.0

- Fixed two silent bugs in the FSRS-4.5 scheduling math: initial stability for a
  first Good/Easy answer was computed from a 2-point interpolation instead of the
  real 4-point lookup, and difficulty was rescaled onto the wrong range, which
  nearly zeroed out its intended effect on how fast stability grows after a correct
  answer and dropped the mean-reversion term entirely. Existing concepts self-heal
  on their next review; no reset needed.
- Fixed a note's mastery status getting silently overwritten by a linked
  prerequisite's status. It's still tracked, just as its own separate "rests on a
  shaky prerequisite" signal (shown on the dashboard) instead of masquerading as the
  note's own FSRS-derived status.
- Fixed the AI question generator sometimes asking about a note's own title or
  organizational placement instead of its content, when the note didn't parse into
  structured concepts.
- Added a "Dismiss" action on the dashboard's recurring-mistakes list, for when the
  tag itself is a bad grading call rather than a real recurring confusion.
- Fixed calibration (the "how sure are you" tracking) permanently freezing at your
  last 100 confidence-tracked answers instead of reflecting your full history.

## 3.2.1

- Fixed hub/index notes (mostly links to other notes) generating quiz questions about
  the link list itself instead of the knowledge those links point to. Headings and
  lines dominated by wikilinks are no longer treated as content.
- Fixed sessions getting stuck reviewing the same small set of notes indefinitely on
  larger vaults: "struggling" notes had no limit on how much of a session's candidate
  pool they could claim, so a real review backlog could crowd out untested material
  forever. Untested notes and concepts now always get a guaranteed share of each
  session.
- Fixed "Notes considered per session" silently truncating sessions you scope
  yourself (a chosen note/folder, or due review) — those now always consider
  everything you picked. The cap only applies to the unscoped auto-session, and its
  setting description no longer wrongly implies it affects API cost.
- Removed dead note-level scheduling and prompt-building code left over from the
  concept-level scheduling migration, plus an unused scope-encoding helper.

## 3.2.0

- **"Review frequency" setting**: controls how aggressively the schedule keeps things
  fresh (FSRS's "desired retention," 70-97%). Lower brings concepts back sooner for
  faster-feeling progress at the cost of more reviews; higher spaces them further apart.
  Previously fixed at 90% with no way to adjust it.
- **"New concepts per day" setting**: caps how many never-before-tested concepts a
  session will introduce per calendar day, independent of the per-session limits. Once
  hit, sessions fill remaining slots by reviewing what's already due instead, so a few
  missed days can't leave the due queue permanently outrunning what's reviewable. Off
  (no cap) by default.
- **A new "Stuck" filter on the graph**: flags concepts that keep failing no matter how
  much they've been reviewed, distinct from ordinary "Learning" (not yet durable) —
  Anki's leech concept, scaled to Grill's spaced, AI-generated concepts.

## 3.1.0

- **Three new question formats**: true/false, select-all-that-apply, and matching, joining
  the existing write/multiple-choice/fill-in-the-blank. All three grade instantly, no AI
  round-trip needed. Format is now assigned deterministically per concept rather than left
  to the model's own judgment — left to itself, a model reliably regresses to only
  multiple-choice and fill-in-the-blank even when explicitly offered the rest; forcing an
  assignment (the same way question difficulty is already forced, not suggested) fixed it in
  live testing. Fill-in-the-blank can now also carry up to three blanks in one sentence
  instead of exactly one.
- **The mastery/graph score is rebuilt on the FSRS memory strength Grill already computes**,
  instead of a raw answer streak (wiped to zero by a single miss) and lifetime-cumulative
  accuracy (an old mistake could drag a note's score down forever, even long after you'd
  since re-learned it properly). A lapse now degrades a concept's score rather than erasing
  it, and coverage no longer scales with however many concepts a dense note happens to
  contain — a long vocabulary list doesn't need proportionally more before it reads
  "covered" than a short one. The "Grade weighting" setting's default shifts from
  coverage-heavy to mastery-first accordingly (existing vaults migrate automatically).
- Fixed a real cap that silently limited every note to its first 12 extractable concepts,
  in document order, forever — content past that point in a long or dense note was never
  reachable by any session, no matter how many you ran. Raised well past realistic note
  sizes.
- Fixed the "reuse generated questions" cache: once a concept had accumulated its maximum
  stored variants, it would keep rotating the same ones indefinitely and never generate a
  fresh question again, regardless of the reuse setting — meaning a generator improvement
  (a new format, a prompt fix) could never reach an already-mature concept. Added a
  "Clear cached questions" button (Settings) as an immediate escape hatch.
- Question generation now retries once automatically on an empty or garbled model response
  before surfacing it as a failure — a known occasional flakiness with reasoning models that
  a second identical request usually doesn't repeat.
- Multi-selecting several notes (or folders) in the file explorer and right-clicking now
  offers "Grill these N notes," alongside the existing single-note/single-folder options.

## 3.0.0

- **The full arcade redesign.** Grill's look used to stop at the banner: the rest of the
  plugin fell back to generic Obsidian styling with an orange accent layered on top. Every
  screen now wears the same identity pulled directly from `docs/hero.svg`'s actual palette:
  the gold/ember double frame with square corner rivets, the dot-grid CRT ground, scanlines,
  and a slow flame glow rising from the base. The start screen, progress dashboard,
  first-run onboarding, and the session summary ("high score" screen) all get the full
  cabinet treatment. The question/answer flow and post-answer feedback screen get a lighter
  touch on purpose: they stay on your own Obsidian theme and just pick up Grill's accent
  color on the progress bar and the Submit/Hint buttons, since legibility while actually
  studying matters more than brand consistency there.
- The learning graph now uses the same fixed arcade palette as everything else instead of
  theme-derived colors, so it no longer looks like a different, more "modern" app bolted
  onto the cabinet. Practised nodes get a soft glow in their own color, the numeric overlay
  uses the pixel face, and note-name labels only fade in once you've genuinely zoomed into
  a small cluster instead of showing all of them at once as an unreadable wall of
  overlapping text. Nodes also got more collision clearance now that they carry a badge and
  sometimes a glow on top of what used to be a bare dot.
- Fixed the cabinet not actually filling its pane: there were two separate layers of
  padding fighting it (the wrap's own, and Obsidian's native pane padding underneath), a
  `max-width` cap left over from the reading-width question flow, and an outset gold
  border that needed a pixel of room beyond its own edge to render, which doesn't exist
  once an element fills the pane exactly, so it was quietly getting clipped on the sides
  with no margin left to spare.
- Fixed interactive elements (filter chips, the "Back to menu" button) losing their
  background on `:focus`/`:active`, which persists after a click unlike `:hover`, which
  just fades when the cursor leaves. Obsidian's own button styling sets a theme-dependent
  background on both, so on a light Obsidian theme these were going gold-text-on-white:
  invisible. Also fixed a related bug this introduced: an active/selected filter chip
  losing its gold "on" state right at the moment you clicked it, since `:focus`/`:active`
  have higher CSS specificity than a single `.is-active` class.
- Filter chips no longer wrap to a second line (a lone "Unlinked" stranded by itself) and
  the settings page picked up the same accent language (a gold/ember gradient section
  rule) without the full cabinet treatment, since you're configuring the plugin there, not
  looking at the banner.

## 2.5.5

- Fixed a due-only session ("Review N due now", the status bar, "Review due
  notes") being silently capped by the same `questionsPerSession` (default 5)
  and `maxNotesPerSession` settings as a regular study session. A note doesn't
  leave the due pile until *all* its due concepts are re-cleared, not just
  one, so a backlog bigger than 5 could never actually shrink, no matter how
  many due sessions you ran, and the button's "N due" promise silently only
  reviewed a handful of them. Due sessions now size themselves to the actual
  backlog instead.
- Fixed session note-selection collapsing onto whichever folder happened to
  sort first when a scope spanned several folders. The untested-notes bucket
  picked candidates in raw vault order with no shuffling or topic-awareness,
  so a broad scope could fill its whole session cap from one folder before a
  second was ever reached. Notes are now interleaved by folder before
  priority-bucketing.
- Changed the default for "Reuse generated questions" from 0 (reuse the exact
  same cached question forever) to 3, so a recurring concept gets a fresh
  phrasing after a few repeats instead of the literal same text every time.
  Existing installs keep whatever value they already have; this only changes
  the default for new ones.
- The AI question-writer now explicitly avoids testing a concept's own label,
  title, heading, or section name — only the substantive content under it —
  closing a gap where a sparse note's fallback concept (labelled by the note's
  own title) could get quizzed as if the title itself were the material.
- The AI question-writer now translates plain-text math notation from a
  note's own writing (`pi^e`, `r_n`) into real LaTeX (`$\pi^e$`, `$r_n$`)
  instead of copying it verbatim. Obsidian renders LaTeX natively; the old
  instruction to use it "where it helps" was too soft for models to act on
  when the source note itself wasn't already using it.
- A due-only session's saved note and live summary now say so ("due review"),
  instead of reading identically to a regular study session.
- Session transcripts now write into monthly subfolders under `Grill/Sessions/`
  instead of one flat folder, so daily use doesn't turn it into hundreds of
  files.
- The "What you keep getting wrong" and "Beaten" lists on the progress
  dashboard are now capped to the ten most-relevant entries shown at once
  (worst/most-recurring first), with a "+N more" indicator, instead of
  growing to a permanent, ever-scrolling list. Nothing is deleted from the
  underlying data.
- Grill now shows a notice at the start of a session when "Send images to the
  model" is on but the chosen model can't actually read images, instead of
  silently degrading to text-only with no visible sign the toggle isn't doing
  anything for that model.
- Fixed multiple-choice answer buttons visually centering a short choice's
  text while a longer, wrapped choice read left-aligned in the same question.
  Buttons weren't given an explicit width, so a short choice's button shrank
  to fit its own text, which centers the label inside a tight box even with
  left alignment set.
- Added Requirements, Installation, and an expanded Privacy and data use
  section to the README, and a new `docs/troubleshooting.md` covering the
  common issues above (and others) with what's actually happening under the
  hood, not just a generic FAQ.

## 2.5.4

- Fixed the knowledge graph getting stuck red instead of progressing red/grey to
  amber to green. The graph's colour logic claimed to mirror the dashboard's
  "struggling" definition (missed at least once, not yet re-confirmed) but
  actually used a looser one: any concept not yet confirmed twice in a row,
  including one that's never been wrong, just answered correctly for the first
  time. So the first correct answer on any fresh concept in a note could paint
  the whole note red, and a multi-concept note could stay red indefinitely as
  each new concept got its first (correct) exposure. Graph colour now uses the
  same "actually missed" definition as the dashboard and due queue.

## 2.5.3

- Fixed the due queue (status bar, "Review N due now", "Review due notes" command)
  not dropping a card after you answered it correctly. Due-ness was checking two
  things: whether the review date had arrived, and whether the item was still
  flagged "struggling", but that flag only clears after two correct answers in a
  row (the anti-luck rule for the "known" streak), so a card you'd just gotten
  right stayed glued to the pile until you answered it right a second time.
  `dueAt` alone already correctly reflects a correct answer by pushing the review
  date out, so due-ness now goes by that alone. The knowledge graph's own
  struggling/red status (which is meant to be sticky until re-confirmed) is
  unchanged.

## 2.5.2

- Fixed the progress bar and "Question N of X" sometimes counting one more question
  than the session could actually deliver, so it looked stuck one short at the end.
  When the AI generator dropped a question during quality filtering (it already does
  this deliberately for slop/yes-no/ungrounded questions), the promised total never
  shrank to match, so the last slot was never filled. The total now adjusts down
  whenever that happens, instead of leaving a phantom question in the count.

## 2.5.1

- Fixed "Review N due now" (the status bar click, the panel button, and the "Review
  due notes" command) starting a full questionsPerSession-length session instead of
  covering only the actually-due/struggling items. The due queue was scoping notes
  correctly but the concept picker underneath still padded the session with
  untested and already-known concepts from those same notes to hit the usual
  session length. "Grill this note/folder" is unaffected: that's meant to be a full
  session and still is.

## 2.5.0

- **Reactive routing now prefers your most-connected weak note.** When you miss a
  question and Grill routes you to a shaky prerequisite, it used to just grab the
  first one it found. Now, among equally-weak candidates, it prefers the one your
  other notes most depend on, shoring it up pays off across the whole session,
  not just the one note you missed. In a sparsely-linked vault this changes
  nothing; the effect only shows up once there's real structure to prefer.
- **Misconception contagion.** When you show a specific confusion on one note
  (AI grading only), Grill now checks whether that same mistake might apply to a
  linked, not-yet-known neighbor, and tests it there before you naturally hit it
  yourself. Bounded to 2 probes per session, and it's honest about not having a
  no-key-mode equivalent yet (no model in the loop to judge whether a raw tag
  actually transfers). Same consent rule as reactive routing: silent mid-session,
  asked first if it would extend a session past its agreed length.
- Fixed a bug found while building the above: a cached question could leak its
  original "you missed X" routing banner into a completely unrelated later
  session if reused through the normal question cache. Cache reuse now always
  reflects why *this* serving was inserted, never a stale one from whenever the
  question was first generated.

## 2.4.2

- Dropped "tutor" from how Grill describes itself: the README tagline and the
  default AI persona now say quizzes/quizmaster instead. Grill tests what you
  already wrote; it doesn't teach new material, so "tutor" overclaimed what it
  does. No change to grading, question generation, or scheduling.

## 2.4.1

- Removed the word "Obsidian" from the plugin description (it's redundant inside
  the plugin directory), required by Obsidian's automated community plugin
  review, which failed the 2.4.0 release over it. No functional change from 2.4.0.

## 2.4.0

- **Study scope is now checkboxes.** Tick any combination of folders, tags, or the
  current note on the start screen instead of picking one from a dropdown; nothing
  ticked studies the whole vault as before.
- **Multiple-choice and fill-in-the-blank questions.** Alongside the usual write-in-
  the-box recall, Grill can now ask real multiple-choice (click an option, graded
  instantly, no model round-trip) and fill-in-the-blank (an inline input in the
  sentence) questions, in both AI and no-key modes. New "Question formats" setting
  (Sessions) to switch back to write-only; AI-mode mixed formats costs a little extra
  prompt per batch, so it's a real toggle, not silently always on.
- **A consent step before a session runs long.** Missing the very last question of a
  session used to silently insert one more (a weak prerequisite check) with no way to
  say no. Now Grill asks first ("one more" or straight to your review) and leaves
  mid-session organic growth exactly as it was.
- **Faster, cheaper AI sessions.** Question generation used to resend every note in
  the whole session on every 2-question batch; it now sends only the 1-2 notes that
  batch's concepts actually come from. Anthropic requests also use real prompt
  caching now (notes/links and the engine rules), so repeat calls in a session cost
  less and respond faster.
- **The no-key (deterministic) generator is meaningfully better.** It was missing
  most of a typical note's testable content: plain sentences with no bold text
  produced nothing at all. It now also treats `[[wikilinks]]` as fill-in-the-blank
  candidates (not just bold), recognizes "is/are called" and "is a/an" as definitions
  alongside the narrower forms it already knew, and no longer lets a bolded term
  steal a line that would have made a cleaner definition card. Heading- and
  formula-derived questions also no longer leak raw `[[wikilink]]` syntax into the
  question text.
- Loading now shows an animated flame in Grill's orange instead of a generic spinner,
  everywhere a wait can happen.
- Cleaned up the end-of-session screen: clearer section spacing and dividers, dropped
  the "missed/skipped notes come back" footnote, and the bottom buttons ("Study
  again" / "Redo these" / "Back to menu") now fill the panel width with distinct
  primary/secondary/tertiary styling instead of three look-alike buttons.
- Fixed a formatting glitch where the "you missed X, checking a foundation it builds
  on" prerequisite banner could show a stray double-dash.

## 2.3.2

- Clearer, more accurate description and README: Grill *colours in* your knowledge graph as
  you learn (it doesn't build it), and it's for learning what's in your own Obsidian notes.
  Rewrote the README opening around a "How to use it" walkthrough and a scannable feature list.

## 2.3.1

- Removed the separate "Connections review" mode (its button and command). Relationship
  questions are becoming part of normal sessions and the graph, so a dedicated mode was
  redundant. The missing-link finder ("Links you haven't made yet") is unchanged.

## 2.3.0

Grill is now built around your **knowledge graph**.

- **Your learning graph.** Opening Grill lands you on a map of your notes, drawn by Grill
  itself. It starts grey; as you practise, each note colours in by how well you know it
  (green known, amber shaky) and grows with how durably you know it, and links between notes
  you've both learned brighten. Pick a folder or tag and that slice lights up so you can see
  what a session will cover, then watch the map change afterwards. This is a *learning* graph
  (what you've proven), separate from Obsidian's graph of what you've written.
- **Grill's folders.** On first run Grill asks which folders are its study material and map
  (leave blank for the whole vault); change it any time in settings. This also keeps the map
  fast on big vaults.
- **Removed:** the old "colour your Obsidian graph" setting and the `grill-status` frontmatter
  it wrote. The new in-app graph replaces it (and does far more). Any `grill-status`/`grill-due`
  properties already written to your notes are left as-is; Grill just stops touching them.

## 2.2.0

- **Redo this quiz.** Every session note now ends with a "Redo this quiz" button. It re-serves
  the exact same questions with no model call to regenerate them (grading still follows your
  setting: AI marks your answers, or you mark yourself). It's practice, so it doesn't change
  your schedule or stats. There's a "Redo these" button on the end-of-session summary too.
- **A proper look.** New retro-arcade hero banner, and the settings page now has an orange rule
  between each section. The README was also reflowed so it reads cleanly inside Obsidian (the
  old hard wrapping showed up as mid-sentence line breaks in reading view).

## 2.1.1

- Shortened the plugin description to fit Obsidian's 250-character limit so the 2.1.0
  update reaches the community list. No functional change from 2.1.0.

## 2.1.0

Grill leans into the thing a flashcard app can't do: it works *inside your knowledge graph*.

- **Find the links you're missing.** In an AI session Grill now looks for two of your notes
  that clearly belong together but aren't linked, quizzes you on the connection, and offers a
  one-tap "Link these notes" button that writes the `[[link]]` into your note for you. The
  candidate pairs come from a cheap, offline check over your notes' vocabulary; a model call
  then confirms only the pairs with a real relationship, so it stays precise. It's on by
  default (AI mode only) and tunable under Sessions, and the dashboard counts the connections
  you've made.
- **Write your own questions.** Drop a `> [!grill]` callout into any note with your question,
  an optional `A:` answer, and an optional `rubric:`, and Grill asks it verbatim, schedules it
  like everything else, and grades your typed answer against your rubric (or, without one,
  against the note). It's a callout, so it folds away and never clutters your prose. Your
  existing `Question:: answer` flashcards still work exactly as before.
- **Questions are cached now.** A generated question is saved per concept and reused when that
  concept comes back up for review, instead of a fresh API call (and a fresh question) every
  single time. It regenerates automatically when you edit the note; set "Reuse generated
  questions" above zero if you'd rather it write a new variant now and then for variety.
- **Careful grading (opt-in).** Turn it on and Grill grades an answer with a small consensus
  of calls and keeps the stricter verdict, cutting the chance of being marked correct when you
  weren't, at a higher per-answer cost.

## 2.0.4

- Housekeeping for the plugin safety scorecard: the confetti canvas now uses
  Obsidian's element helpers and a CSS class instead of raw DOM and inline styles,
  the image-resize canvas uses the same helper, and a couple of type casts are
  replaced with proper `instanceof` checks. No behaviour change.

## 2.0.3

- **Sound and celebration.** Grill now plays a short cue on every answer (a bright
  ding for correct, a soft tone for partial, a gentle low blip for wrong), a finish
  cue at the end of a session, and a triumphant fanfare with a confetti burst when
  you get a whole session right. All synthesized on the fly, so no audio files ship
  with the plugin, and it's off with a single toggle ("Sound & celebration") if you'd
  rather study in silence.

## 2.0.2

- **Persona can't touch your grades.** The grader now applies its verdict bands
  regardless of the persona you set, so a "lenient" (or hostile, in a shared vault)
  persona can only change the wording of feedback, never whether an answer is marked
  correct. Scoring stays fixed, as promised.
- **Reference notes from your instructions with `[[links]]`.** Point at another note
  in `Grill/Instructions.md` and Grill reads it in, so a longer style guide or marking
  rubric can live in its own note. Referenced text is capped (and rides along in every
  session), so keep it lean.

## 2.0.1

- Dashboard accuracy now reads "0%" on a fresh vault instead of a lone dash, so it
  lines up with the other stats (which already show 0 when you haven't studied yet).

## 2.0.0

Grill 2.0 turns your link graph and your answer history into a real tutor, not just a
question generator.

- **It reacts when you miss something.** Get a question wrong and Grill now routes you
  straight to a weak note it builds on, so you shore up the foundation before carrying on,
  then returns to where you were. It reads your own `[[wikilinks]]` as the prerequisite
  map, picks the shakiest foundation, and shows you why you were sent there. Bounded, so a
  run of wrong answers can't send you down a rabbit hole.
- **Mastery is harder to fake.** A single lucky answer no longer marks a concept known;
  Grill waits for a second, corroborating recall. A note only counts as mastered once
  enough of its concepts are genuinely confirmed, so the colour you see is the state you're
  in. (Your notes will read "known" more slowly than before, on purpose.)
- **Weak questions get dropped before you see them.** A new deterministic check throws out
  slop a model sometimes produces: yes/no questions, multiple-choice stems with no options,
  hints that give the answer away, near-duplicates, and questions ungrounded in your note,
  with no extra model call. This matters most on small local models.
- **New notes start at the right level.** A brand-new concept in a note whose foundations
  you've already mastered starts a rung harder, instead of always lobbing you the easiest
  possible question.
- **A persona you can rewrite.** Grill's default character is now shown, and editable, in
  `Grill/Instructions.md`: make it a strict examiner, a gentle guide, a blunt drill
  sergeant, whatever you like. Only the voice changes; how questions are built and graded is
  fixed, so your marks stay consistent.
- **Local models are much faster.** Grill now turns off "thinking" mode for local models
  like Qwen, which were spending fifteen-plus seconds per answer on hidden reasoning. Grades
  come back in a second or two now, with no loss in quality.
- **Confidence check (optional, off by default).** Turn it on and Grill asks how sure you
  were after each answer, then tells you in the debrief when you lean over- or
  underconfident. No extra model cost.
- **A model guide.** New `docs/models.md` recommends what to run by budget and by how much
  memory your machine has, with or without a key.

## 1.9.0

- **Connections review.** A new session mode that quizzes you on how your linked notes
  relate, bridging concepts across `[[wikilinks]]` instead of one note at a time. Grill
  picks notes that are joined by links, pairs each concept with a linked neighbour
  (favouring a weak one), and asks questions that test the relationship between the two,
  not either note alone. Start it from the "Connections review" button on the start
  screen or the command of the same name; it respects the study-scope dropdown.
- Each connection question shows an "A to B" bridge badge (hidden note names are still
  honoured), and the end-of-session summary recaps the note-pairs you were tested on.
- Scheduling is unchanged: every question is still anchored to a single concept on the
  same FSRS schedule.

## 1.8.2

- Drop the clipboard fallback in graph-colour setup (shows manual instructions instead),
  removing an unnecessary clipboard-access capability.
- List vault tags via the public metadata API instead of an undocumented internal call.

## 1.8.1

- Shorten the plugin description to fit Obsidian's 250-character manifest limit.

## 1.8.0

- **Custom (OpenAI-compatible) provider.** Point Grill at any OpenAI-compatible endpoint:
  OpenRouter, Groq, Together, Fireworks, LM Studio, Kimi, and more. Set a base URL, add a
  key (or leave it blank for local servers), pick a model, done. No plugin update needed
  when a new provider launches.
