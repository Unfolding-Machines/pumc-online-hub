# AI Assistant

> **Premium Extra**  
> The AI Assistant is an optional premium extra for PUM Companion. You can unlock it via the in-app store or as a DLC on your preferred platform.

PUM Companion includes powerful AI assistant designed to enhance your solo RPG experience. From generating characters and locations to expanding your narrative notes and visualizing your world, the AI acts as a creative partner that helps you overcome writer's block and adds depth to your stories.

---

## Getting Started with AI

To use the AI features in PUM Companion, you need to provide your own API keys from supported providers. This ensures that you only pay for what you use and have full control over your data.

### Supported Providers (Standard Mode)

For most users, we recommend starting with one of these two providers:

*   **Google Gemini:** Offers a generous free tier and excellent performance.
    *   [Get a Google AI Studio API Key](https://aistudio.google.com/app/apikey)
*   **OpenAI (ChatGPT):** The industry standard for high-quality text generation.
    *   [Get an OpenAI API Key](https://platform.openai.com/api-keys)

*Note: Advanced users can also configure local models via Ollama or other OpenAI-compatible services in the Advanced AI section.*

---

## Activation and Consent

Before you can use AI features, you must activate them in the application settings and provide your consent.

1.  Open **Settings** from the Main Menu or the Game Interface.
2.  Navigate to the **AI Settings** tab.
3.  **Read and Accept the Consent:** PUM Companion prioritizes your privacy. The AI features only send the data necessary to fulfill your requests (like your current plot notes or character descriptions) to the provider you choose.
4.  **Enter your API Key:** Paste your key into the corresponding field (e.g., Gemini API Key).
5.  **Select your Provider:** In the "Text Generation" section, choose your preferred provider and model.

![ai-settings-activation](assets/screenshots/ai-settings-activation.png)

---

## Configuring Your Game AI

Each game has its own **AI Game Settings**: open them with the **AI Settings (Robot Icon)** in the Game Interface. When you create a game with AI, they are the second step of [Draft with AI](#creating-a-story-with-ai-draft-with-ai). A story in a world starts from the world's own AI preferences.

### Preferences

These three fields are your player preferences. The AI reads them with every request in this game, so a few honest lines here shape everything it writes.

*   **Game System & Universe:** The game system you play with, the setting, and anything particular about this game. Name your system here, so the AI knows whose rules and terms to use, and describe the world in a line or two (e.g., "A detective story set in a rainy, neon-lit harbor city, played with a light dice system").
*   **Writing Style Preferences:** How the AI should write for you: tone, length, point of view, what to avoid, and even the language (e.g., "Quiet and tense, focused on what characters feel. Short paragraphs. No modern slang.").
*   **Image Style Preferences:** The look of generated pictures (e.g., "Oil painting, moody lighting" or "Clean line art, muted colors").

**Tip:** The **Magic Wand** next to each field has the AI suggest a text from what your game already holds. Use it as a starting point and make it your own.

Below the preferences, two shortcuts open what the AI knows about your story: **Go to Plot Scope** and **Go to Rulebook** (or **Create Rulebook** if there is none yet). See [What the AI Knows About Your Story](#what-the-ai-knows-about-your-story).

### Voice

Shown when a voice provider is set up, for **Read aloud**:

*   **Voice:** The narrator's voice.
*   **Narrator Style:** How the narrator reads (e.g., "Calm and warm", "Breathless and urgent").
*   **Voice ID:** With ElevenLabs, the voice to use for the narrator. Each character can have a voice of their own, which takes over when they speak.

### Output

These settings balance what you get against what you spend.

*   **Output depth:** How long and detailed AI answers are.
*   **Visual consistency:** Lets the AI take your portraits and covers into account, so texts and images match how your characters and places look.
    *   **Disabled (lower cost):** Portraits and covers are not used.
    *   **Approximate (medium cost):** The AI looks at each portrait and cover once and remembers what it saw, so characters and places keep their features. This is the default.
    *   **Faithful (higher cost):** Generated images also see the portraits and covers of who and what is in the scene, so the same character looks like the same person. This adds a small cost to every image. It needs an image model that accepts reference images (most OpenRouter image models, Google Gemini image models, OpenAI GPT Image, or ComfyUI with a [Reference Workflow](ai-providers.md#6-comfyui-advanced)). With other image models the option is unavailable and images are drawn from descriptions.
*   **Generate images in entities / plot nodes:** Whether the AI also creates images when it creates characters, locations, documents, the gamemaster, or plot nodes.

### Oracles & Creativity

*   **AI Oracle Leverage:** How much the AI relies on PUM's oracles for its ideas: *Disabled* (AI only), *Simple* (the best single oracle), or *Advanced* (multiple oracles).
*   **Creativity bias:** Lower leans towards logic and following instructions, higher towards unpredictable and creative ideas.
*   **Show AI oracle rolls:** Displays the oracle rolls the AI makes in the cinematic overlay.

---

## What the AI Knows About Your Story

The AI doesn't remember your game between requests. Every time you ask for something, the app gathers what it needs and sends it along: your preferences, the recent log, the characters and places involved, and a few texts that tell the AI what your story is about. Those texts are the **scopes** and the **Rulebook**. They are short on purpose: think of them as the synopsis on the back of a book, not the book itself.

### The three scopes

A **Story** is one game you play. In **World building**, stories can belong to a **World**, and a world can group its stories into **Campaigns**. Each level has a scope of its own:

*   **Plot Scope** (each story): What this story is about. Who your characters are, what they are after, what stands in their way, and which part of the larger tale this story covers. It lives in the **Plot scope** tab of the **Gamemaster** entry, and **Go to Plot Scope** in the AI settings takes you there.
*   **World Scope** (a world): The truths of the whole world, shared by every story in it: its setting, its powers, its history, the tone it keeps. You write it in World building.
*   **Campaign Scope** (a campaign in a world): The arc that ties a run of stories together: the long threat, the goal across sessions, where the campaign is heading.

In a story that belongs to a world, the Gamemaster entry shows the World Scope and Campaign Scope as read-only tabs after the Plot Scope. You edit them in World building, and the story picks up the changes the next time it opens.

### How the AI uses them

*   The **Plot Scope** goes with nearly every request: the writing actions, Build narrative and Interpret, the chat, oracle answers, and when the AI creates characters, places, plot nodes or tables. It is the AI's compass for what matters in this story.
*   In a world, the **World Scope** and **Campaign Scope** go along as background. The Plot Scope stays the story's own direction; the world and campaign around it only inform it. The AI also gets a short account of the **earlier stories** of the campaign, so it builds on where they left the world without retelling them, your latest **world log** notes, and an index of the **world library**, so it names existing entries instead of inventing near copies.
*   Long scopes are shortened to fit, keeping their beginning and their latest part, so put what matters most at the top.

### The Rulebook

The **Rulebook** tab of the Gamemaster entry holds the rules and procedures of your game system, in your own words or pasted from your notes. The AI reads it when it plays by the rules, such as Instruct with **Use mechanics** on, and Interpret on dice and table rolls. A long Rulebook is split into sections, and the AI reads the core and the sections the request needs. A world keeps a **World Rulebook** for all its stories.

### Books

Your PDFs (rulebooks, sourcebooks, adventures) can be read by the AI too, but only once they are prepared. Right-click a PDF in an entity's media, or open it in the [PDF Reader](pdf-reader.md), and choose **Configure AI use**. The book is prepared once, with a small AI call, and is then listed for your games. Requests with **Use sources** look things up in your books, or in the one you pick.

### Do I need the scopes if I have the PDFs?

Yes, in most cases. Books describe a game system and its world in general. The Plot Scope says what *your* story is: who your characters are, what they want right now, and which part of the world you are playing in. A book rarely knows that, unless you play a published adventure from start to end (see **Play by the book** below).

A good split: the **books** for rules and setting details, the **Rulebook** for the core procedures you want the AI to always keep in mind, the **Plot Scope** for your story, and the **preferences** for how you like it told. There is no single right amount; write what you want the AI to keep its eye on, and adjust as you see how it plays.

---

## Creating a Story with AI (Draft with AI)

When you start a new game, choose **Draft with AI** instead of **Guided setup**, and the AI drafts the whole game for you: title and cover, Plot Scope, characters, locations, plot nodes, and even the opening scene. Everything it makes is yours to change afterwards.

### Step 1: Game Generation Configuration

*   **What should the game be about? (optional):** A line or a paragraph about the story you want. Leave it empty to be surprised. The **Generate** button next to it has the AI pitch an idea you can edit.
*   **Books:** Tick the prepared books to build the game from: your rulebooks, sourcebooks or adventures. **Add PDF** prepares a new one; it is prepared once and then listed for every new game. With books ticked, the AI takes its setting, people and places from them, and the oracles still add the twists.
*   **Play by the book:** Choose one of the ticked books to play the adventure it contains, from its start. The AI builds the game from that adventure: its opening, its cast, its places. Leave it at **None: a new story of my own**, and the books serve as reference, rules and inspiration for a story of your own.
*   **Use oracles for inspiration:** The AI rolls on PUM's world-building oracles for ideas (recommended). Turn it off to rely only on your description and books.
*   **Opening scene:** The gamemaster writes the first log entry, setting the first scene for the characters you create next.
*   **Entities configuration** and **Plot nodes configuration:** How many characters, locations and plot nodes to make (a minimum and a maximum of each), and whether to generate pictures for them.

### Step 2: AI Game Settings

Next come the [AI Game Settings](#configuring-your-game-ai) for the new game, already filled in from your description: preferences, output, oracles. Check them, change what you like, and confirm. **Back** returns to the first step with every choice kept.

The AI then writes the game, which takes a little while.

### In a world

In World building, a new story can be drafted with AI as well. There, the AI writes it from the world: its scopes, its library, its books, and the earlier stories of the campaign. It doesn't invent a world of its own, so the pitch button is not offered.

---

## AI Feature Overview

The AI shows up in several places while you play. This section walks through each of them: where to find it, what it does, and how it fits with the rest.

### ✍️ Writing in the Log: the AI Menu

The log input, where you type your story, has an AI button. Its menu holds the writing actions. The same menu appears in the full-screen editor and in the toolbar of journals and documents. Actions that end in "…" open a small dialog first.

*   **Instruct…:** Tell the AI in your own words what to write, and it writes it. This is the open-ended action: anything you can describe, you can ask for.
*   **Elaborate:** Carries on from your draft without any instruction. It picks up your notes and turns them into fuller prose. The small toggle at the end of the row sets how much it writes.
*   **Enhance:** Improves the style and flow of what you wrote.
*   **Proofread:** Fixes spelling and grammar.
*   **Condense:** Shortens a long passage into a tighter one.
*   **Illustrate…:** Makes a picture from your draft and the recent story, and attaches it to the entry you are writing. The dialog lets you add visual details, or you can leave it empty.

Enhance, Proofread and Condense work on the text you selected, or on the whole draft when nothing is selected. Elaborate and Instruct write at the cursor. If you selected text, Instruct replaces it and Elaborate adds after it.

#### Using Instruct

1.  Place the cursor where the new text should go, or select the part you want rewritten. You can also start from an empty input.
2.  Open the AI menu and choose **Instruct…**.
3.  Write your instruction. Say what should happen, what to change, or what the next passage should cover. Your draft is sent along with it, so the AI knows what you already have.
4.  Set the options if you need them:
    *   **Use mechanics:** The AI reads your Rulebook, stats and sheets and plays by the rules. With this on, the text also tells the mechanical side of what happens.
    *   **Use sources:** The AI looks things up in your books, or in the one book you pick.
    *   **Output depth** and **Context Strategy:** How long the answer is, and how much of the story the AI reads first. They start from your game's settings and apply to this request only.
    *   **Submit right away:** The text goes straight into the log as an AI entry. Without it, the text lands in the input for you to edit and post yourself.
5.  Confirm. The AI button spins while the AI writes, and you can click it to cancel.

**Who is speaking matters.** Instruct and Elaborate write as the speaker selected in the log input. With the **Gamemaster** as speaker, the AI writes as a gamemaster would: the scene, the world, what other people do. With one of your characters as speaker, it writes from that character's point of view.

Some instructions that work well: "What could happen next?", "How would Tom react to this?", "Open the scene by describing the place: what we see and hear." With **Use mechanics** on, the AI also brings in your game's rules: it may call for a roll, use stats, and check your character sheets. Without it, the text stays purely narrative.

Only Instruct with **Submit right away** creates an AI entry in the log. Such entries can come with [proposed changes](#proposed-changes) and can be [rerun](#show-prompt-and-rerun). Text you post yourself counts as your own writing.

#### Instruct, Elaborate, Build narrative and Interpret: which one?

*   **Elaborate** continues your draft. Use it when you know roughly what happens and want it written out.
*   **Instruct** follows your instruction. Use it when you want something specific: a scene, a change of tone, what a character says next, a rewrite of a paragraph.
*   **Build narrative** and **Interpret** read a result that is already in the log, such as an oracle answer, a plot beat, a dice roll or a table roll, and tell what it means for the story. You don't write anything for them. See below.

### 🎲 Making Sense of Results: Build Narrative and Interpret

When you roll an oracle or a plot beat, the latest result in the log gets a **Build narrative** button. Click it and the AI writes how that result plays out in your story, as a new entry right after it.

Dice rolls and table rolls get **Interpret** instead, because the rules matter there. Interpret is in the entry's menu (right-click, or long press on touch screens). If you would rather have it as a button under the roll, turn on **Interpret button on rolls** in the log area settings. Both have a small length toggle beside them, to pick how much the AI writes this time.

Both only appear on the latest result that has no AI text after it yet. Once the story moves past a result, they go away. Before it writes, the AI may ask you a [clarifying question](#clarifying-questions).

### 💬 Answer Directly

In the oracles panel, **Answer directly** lets you ask a question in your own words. The AI rolls the oracles that fit, reads the result in the light of your story, and answers in a few words of prose that can go into your log.

### 🖼️ Actions on a Log Entry

Right-click a log entry, or long press it on a touch screen, to open its menu. Depending on the entry, it holds these AI actions:

*   **Illustrate:** Makes a picture of what the entry tells, using the recent story, the characters in it and your image style. A dialog lets you add visual details first, or you can leave it empty. It needs an image model set up in the AI settings.
*   **Animate:** Turns the entry into a short clip. On an entry with a picture, that picture comes to life. On a written entry or a roll, the clip is made from the story. It works only with OpenRouter, and only once **Video Generation** is on and a **Video Model** is picked in the AI settings. The dialog offers:
    *   **What moves** or **What the clip shows:** Optional. Leave them empty, and the AI decides from the moment in the story.
    *   **Illustrate first:** Makes a picture first and then animates it. It is slower and costs an image, but the clip sticks closer to your image style.
    *   **Length**, **Resolution** and **Sound:** Sound costs more. The dialog shows an estimate of what one clip costs.

    The clip renders in the background while you keep playing. Once it is ready, it plays inside the entry, and **Download clip** saves it.
*   **Read aloud:** A narrator voice reads the entry. It needs a voice provider in the AI settings. Afterwards, **Download reading** saves the audio and **Delete reading** removes it.
*   **Interpret:** On dice and table rolls, as described above.
*   **Show prompt:** On entries the AI wrote. See [Show prompt and Rerun](#show-prompt-and-rerun).

### 🧩 Proposed Changes

Sometimes the story settles something that your records don't hold yet: a new character walks in, a piece of lore is worked out, a clock on the board should tick forward. Beside what it writes, the AI can then offer to record it for you. These offers are proposed changes. **Nothing changes until you apply it.**

They can come with Build narrative, Interpret, Answer directly, Instruct with **Submit right away**, and with chat answers. Most answers come without any. A proposal can be, for example:

*   a new character, location or document;
*   paragraphs added to a journal, either to an existing tab or to a new one. The AI only ever adds to a journal and never rewrites what is there;
*   a new plot node, or a new name or notes for one the story changed;
*   a clock, track or counter set to a new value;
*   a note, a piece, an arrow, or a character placed on a board, or a character now present in a place.

**In the log**, proposals sit folded under the entry the AI wrote, in one quiet line: **Proposed changes (n)**. Ignoring them costs nothing. Click the line to open it:

*   **Apply** makes that one change. The line then reads as applied and offers **Undo**.
*   **Apply all** appears when two or more are waiting. It applies them in order, so a proposal that builds on another (say, a character placed in a location that is also new) finds what it needs.
*   **Show what it adds** previews the text a document or journal would gain.
*   Some lines can't be applied right now, and they say why: **Already exists**, **No longer there**, **Changed since** (with what the value is now), or **Waiting for** another proposal to be applied first.
*   The **X** at the end of the folded line closes the list for good. Whatever you applied stays.

As the story moves on, the list folds again, and it leaves the log by itself a few entries later, applied or not. The log reads back clean. Deleting what came after brings it back.

**In the chat**, the same lines appear under the answer, already open, since you asked there.

**Undo** works as long as the thing was not changed afterwards. For example, a new character you have since edited stays.

If you don't want proposals, click **Don't offer changes** at the end of an open list. To bring them back, turn on **Allow AI to propose changes** in Settings, under AI.

> Proposals in the log are kept while the game is open. After you close and reopen the game, the offers are gone; whatever you applied stays.

### ❓ Clarifying Questions

Now and then, the AI can't write well without a fact only you know. Is the sword drawn or sheathed? Is it raining? If a wrong guess would derail what follows, it asks you first instead of guessing.

A question comes with a few short options. You can:

*   click an option;
*   click **Write my own** and type your answer;
*   click **Not sure**, which leaves the choice to the AI;
*   close the question to set it aside.

After your answer, the AI writes. It never asks twice in a row.

**In the log**, a question from Build narrative or Interpret waits under the result it was asked about. Nothing is written yet, so take your time. Doing something else in the log sets the question aside, and the result stays as it was. You can click Build narrative or Interpret again later.

**In the chat**, the question and its options appear under the answer. Clicking an option sends it as your next message.

Instruct and Answer directly never ask, because you already said what you want. Questions are also skipped with the Swift context strategy, where asking would cost a second run.

If you'd rather the AI always decides for itself, click **Don't ask me again** on any question. To bring questions back, turn on **Ask me back** in Settings, under AI.

### 🔁 Show Prompt and Rerun

AI entries in the log remember what they were asked for. **Show prompt** in the entry's menu shows that request: the instruction or question, the options used, what it ran on, any clarifying answer, the model and the time.

The latest AI entry in a log can also run again. Its dialog opens filled in as before. Change the instruction or the options, or leave them as they are, and click **Rerun**. The new text replaces the old one in the same place, and the old text is not kept. Any proposals from the old text go with it.

Rerun is offered while the AI entry is still recent: it must be the latest AI entry, with no more than a few entries after it. For Build narrative and Interpret, the result they ran on must still be in the log. Otherwise, Show prompt just shows the request.

### 💬 The Chat

The **Chat** tab, with the sparkle icon at the top of the log panel, switches the log for a conversation with the AI. Click the tab again to switch between your chats or start a **New chat**. The empty chat suggests some topics to get you going.

The chat reads your story to answer: the recent log, your characters, locations and documents, plot nodes, sheets, the board, and your books. **Sources (n)** under an answer lists what it read. Right-click a message to copy it, or to edit one of yours and ask again.

Use the chat to brainstorm, ask about your world or the rules, plan what comes next, or talk through an idea. From the chat, the AI can also [propose changes](#proposed-changes) and ask [clarifying questions](#clarifying-questions).

What the chat does **not** do:

*   **It doesn't write the story.** Nothing from the chat goes into the log. To have the AI write the story, use **Instruct** in the log input, or **Build narrative** and **Interpret** on a result.
*   **It doesn't make pictures or clips.** For a picture of the scene, use **Illustrate** on a log entry, or in the log input's AI menu. Entity sheets have their own image tools.

### 👤 Entity Generation
When creating a new Character, Location, or Compendium, you can provide just a brief concept and let the AI fill in the details. It will generate a description, personality traits, and even a visual appearance that fits your world.

### 🎭 Plot Node Generation
Enhance your Plot Unfolding Machine with World Building and Obstacles for your story. The AI can suggest new plot nodes based on your game's genre and current narrative, helping to keep the story dynamic and engaging.

### 📝 Draft with AI
Creates a whole new game for you, from a line of description or from your books. See [Creating a Story with AI](#creating-a-story-with-ai-draft-with-ai).

### 🖼️ Image Generation
Either indirectly through creating Entities and Plot Nodes, or directly within a character or a location, you can generate images that match your specified style and description. The AI will create visuals that bring your world to life. With **Visual consistency** on, your existing portraits and covers keep characters and places looking like themselves across new images.

### ⚙️ Where the Switches Are

*   **Allow AI to propose changes** and **Ask me back:** Settings, under AI. Both are on by default.
*   **Video Generation** and **Video Model**, for Animate: Settings, under AI.
*   **Interpret button on rolls:** Settings, in the log area settings.

---

## Privacy and Data
PUM Companion is designed with a "Privacy First" approach. Your API keys are stored locally on your device. Data is only sent to the AI provider when you explicitly click an AI-related button. No story data is ever sold or used for training by Unfolding Machines.
