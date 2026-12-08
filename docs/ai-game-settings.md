# AI Game Settings & Preferences

> **Needs the AI Assistant extra.** See [AI Assistant](ai-assistant.md) for how to unlock and set it up.

Each game has its own **AI Game Settings**: open them with the **AI Settings (Robot Icon)** in the Game Interface. When you create a game with AI, they are the second step of [Draft with AI](ai-draft-game.md). A story in a world starts from the world's own AI preferences.

The dialog has two tabs: **Preferences**, for what you tell the AI about your game, and **Behaviour**, for how the AI works with you. It opens on the tab you used last.

## Preferences Tab

These three fields are your player preferences. The AI reads them with every request in this game, so a few honest lines here shape everything it writes.

*   **Game System & Universe:** The game system you play with, the setting, and anything particular about this game. Name your system here, so the AI knows whose rules and terms to use, and describe the world in a line or two (e.g., "A detective story set in a rainy, neon-lit harbor city, played with a light dice system").
*   **Writing Style Preferences:** How the AI should write for you: tone, length, point of view, what to avoid, and even the language (e.g., "Quiet and tense, focused on what characters feel. Short paragraphs. No modern slang.").
*   **Image Style Preferences:** The look of generated pictures (e.g., "Oil painting, moody lighting" or "Clean line art, muted colors").

**Tip:** The **Magic Wand** next to each field has the AI suggest a text from what your game already holds. Use it as a starting point and make it your own.

### Voice

Shown when a voice provider is set up, for **Read aloud**:

*   **Narrator Style:** How the narrator reads (e.g., "Calm and warm", "Breathless and urgent").
*   **Voice:** The narrator's voice for this game. The first choice follows the voice picked in Settings.
*   **Voice ID:** With ElevenLabs, the voice to use for the narrator. Each character can have a voice of their own, which takes over when they speak.

### Scope and Rulebook

At the bottom, two shortcuts open what the AI knows about your story: **Go to Plot Scope** and **Go to Rulebook** (or **Create Rulebook** if there is none yet). See [What the AI Knows About Your Story](ai-context.md).

## Behaviour Tab

### Writing

*   **Output depth:** How long and detailed AI answers are.
*   **Oracle inspiration:** Whether PUM's oracles inspire the AI, which helps keep clichés and tropes out. It applies when the AI creates characters, places and plot nodes, and when it answers oracle questions. **Use 1 to 3 oracles** lets the AI roll on them for ideas; **Play by the book** leaves them out, which can be a good choice when the AI pulls from your books. A game drafted by the book starts with it.

### Images

These settings balance what you get against what you spend.

*   **Visual consistency:** Lets the AI take your portraits and covers into account, so texts and images match how your characters and places look.
    *   **Disabled (lower cost):** Portraits and covers are not used.
    *   **Approximate (medium cost):** The AI looks at each portrait and cover once and remembers what it saw, so characters and places keep their features. This is the default.
    *   **Faithful (higher cost):** Generated images also see the portraits and covers of who and what is in the scene, so the same character looks like the same person. This adds a small cost to every image. It needs an image model that accepts reference images (most OpenRouter image models, Google Gemini image models, OpenAI GPT Image, or ComfyUI with a [Reference Workflow](ai-providers.md#6-comfyui-advanced)). With other image models the option is unavailable and images are drawn from descriptions.
*   **Generate images in entities / plot nodes:** Whether the AI also creates images when it creates characters, locations, documents, the gamemaster, or plot nodes.

### Interaction

How the AI deals with you during play. Unlike the rest of this dialog, these apply to all your games.

*   **Offer story changes:** Beside what it writes, the AI may offer changes to your story's records, such as a new character or a track on the board. Nothing changes until you apply it. On by default. See [Suggested Changes](ai-proposals.md#suggested-changes).
*   **Ask questions during play:** The AI may hand the story back to you with a question, with ready answers to pick from or your own to write. Off by default. See [Clarifying Questions](ai-proposals.md#clarifying-questions).
*   **Interpret button on rolls:** Shows Interpret as a button under the latest dice or table roll. Off, Interpret is in the entry's menu. See [Writing & Playing with AI](ai-writing.md).
