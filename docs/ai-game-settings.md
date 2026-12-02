# AI Game Settings & Preferences

> **Needs the AI Assistant extra.** See [AI Assistant](ai-assistant.md) for how to unlock and set it up.

Each game has its own **AI Game Settings**: open them with the **AI Settings (Robot Icon)** in the Game Interface. When you create a game with AI, they are the second step of [Draft with AI](ai-draft-game.md). A story in a world starts from the world's own AI preferences.

## Preferences

These three fields are your player preferences. The AI reads them with every request in this game, so a few honest lines here shape everything it writes.

*   **Game System & Universe:** The game system you play with, the setting, and anything particular about this game. Name your system here, so the AI knows whose rules and terms to use, and describe the world in a line or two (e.g., "A detective story set in a rainy, neon-lit harbor city, played with a light dice system").
*   **Writing Style Preferences:** How the AI should write for you: tone, length, point of view, what to avoid, and even the language (e.g., "Quiet and tense, focused on what characters feel. Short paragraphs. No modern slang.").
*   **Image Style Preferences:** The look of generated pictures (e.g., "Oil painting, moody lighting" or "Clean line art, muted colors").

**Tip:** The **Magic Wand** next to each field has the AI suggest a text from what your game already holds. Use it as a starting point and make it your own.

Below the preferences, two shortcuts open what the AI knows about your story: **Go to Plot Scope** and **Go to Rulebook** (or **Create Rulebook** if there is none yet). See [What the AI Knows About Your Story](ai-context.md).

## Voice

Shown when a voice provider is set up, for **Read aloud**:

*   **Voice:** The narrator's voice.
*   **Narrator Style:** How the narrator reads (e.g., "Calm and warm", "Breathless and urgent").
*   **Voice ID:** With ElevenLabs, the voice to use for the narrator. Each character can have a voice of their own, which takes over when they speak.

## Output

These settings balance what you get against what you spend.

*   **Output depth:** How long and detailed AI answers are.
*   **Visual consistency:** Lets the AI take your portraits and covers into account, so texts and images match how your characters and places look.
    *   **Disabled (lower cost):** Portraits and covers are not used.
    *   **Approximate (medium cost):** The AI looks at each portrait and cover once and remembers what it saw, so characters and places keep their features. This is the default.
    *   **Faithful (higher cost):** Generated images also see the portraits and covers of who and what is in the scene, so the same character looks like the same person. This adds a small cost to every image. It needs an image model that accepts reference images (most OpenRouter image models, Google Gemini image models, OpenAI GPT Image, or ComfyUI with a [Reference Workflow](ai-providers.md#6-comfyui-advanced)). With other image models the option is unavailable and images are drawn from descriptions.
*   **Generate images in entities / plot nodes:** Whether the AI also creates images when it creates characters, locations, documents, the gamemaster, or plot nodes.

## Oracles & Creativity

*   **AI Oracle Leverage:** How much the AI relies on PUM's oracles for its ideas: *Disabled* (AI only), *Simple* (the best single oracle), or *Advanced* (multiple oracles).
*   **Creativity bias:** Lower leans towards logic and following instructions, higher towards unpredictable and creative ideas.
*   **Show AI oracle rolls:** Displays the oracle rolls the AI makes in the cinematic overlay.
