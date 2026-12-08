# Writing & Playing with AI: Instruct, Interpret, Illustrate

> **Needs the AI Assistant extra.** See [AI Assistant](ai-assistant.md) for how to unlock and set it up.

## Writing in the Log: the AI Menu

The log input, where you type your story, has an AI button. Its menu holds the writing actions. The same menu appears in the full-screen editor and in the toolbar of journals and documents. Actions that end in "…" open a small dialog first.

*   **Instruct…:** Tell the AI in your own words what to write, and it writes it. This is the open-ended action: anything you can describe, you can ask for.
*   **Elaborate:** Carries on from your draft without any instruction. It picks up your notes and turns them into fuller prose. The small toggle at the end of the row sets how much it writes.
*   **Enhance:** Improves the style and flow of what you wrote.
*   **Proofread:** Fixes spelling and grammar.
*   **Condense:** Shortens a long passage into a tighter one.
*   **Illustrate…:** Makes a picture from your draft and the recent story, and attaches it to the entry you are writing. The dialog lets you add visual details, or you can leave it empty.

Enhance, Proofread and Condense work on the text you selected, or on the whole draft when nothing is selected. Elaborate and Instruct write at the cursor. If you selected text, Instruct replaces it and Elaborate adds after it.

### Using Instruct

1.  Place the cursor where the new text should go, or select the part you want rewritten. You can also start from an empty input.
2.  Open the AI menu and choose **Instruct…**.
3.  Write your instruction. Say what should happen, what to change, or what the next passage should cover. Your draft is sent along with it, so the AI knows what you already have.
4.  Set the options if you need them:
    *   **Use mechanics:** The AI reads your Rulebook, stats and sheets and plays by the rules. With this on, the text also tells the mechanical side of what happens.
    *   **Use sources:** The AI looks things up in your books, or in the one book you pick.
    *   **Output depth** and **Context Strategy:** How long the answer is, and how much of the story the AI reads first. They start from your game's settings and apply to this request only.
    *   **Submit right away:** The text goes straight into the log as an AI entry, which can ask you [questions](ai-proposals.md#clarifying-questions) and [suggest changes](ai-proposals.md#suggested-changes). Without it, the text lands in the input for you to review, and posts as your own entry.
5.  Confirm. The AI button spins while the AI writes, and you can click it to cancel.

**Who is speaking matters.** Instruct and Elaborate write as the speaker selected in the log input. With the **Gamemaster** as speaker, the AI writes as a gamemaster would: the scene, the world, what other people do. With one of your characters as speaker, it writes from that character's point of view.

Some instructions that work well: "What could happen next?", "How would Tom react to this?", "Open the scene by describing the place: what we see and hear." With **Use mechanics** on, the AI also brings in your game's rules: it may call for a roll, use stats, and check your character sheets. Without it, the text stays purely narrative.

Only Instruct with **Submit right away** creates an AI entry in the log. Such entries can come with [suggested changes](ai-proposals.md#suggested-changes) and [questions](ai-proposals.md#clarifying-questions), and can be [rerun](ai-proposals.md#show-prompt-and-rerun). Text you post yourself counts as your own writing.

### Instruct, Elaborate, Build narrative and Interpret: which one?

*   **Elaborate** continues your draft. Use it when you know roughly what happens and want it written out.
*   **Instruct** follows your instruction. Use it when you want something specific: a scene, a change of tone, what a character says next, a rewrite of a paragraph.
*   **Build narrative** and **Interpret** read a result that is already in the log, such as an oracle answer, a plot beat, a dice roll or a table roll, and tell what it means for the story. You don't write anything for them. See below.

## Making Sense of Results: Build Narrative and Interpret

When you roll an oracle or a plot beat, the latest result in the log gets a **Build narrative** button. Click it and the AI writes how that result plays out in your story, as a new entry right after it.

Dice rolls and table rolls get **Interpret** instead, because the rules matter there. Interpret is in the entry's menu (right-click, or long press on touch screens). If you would rather have it as a button under the roll, turn on **Interpret button on rolls** in [AI Game Settings](ai-game-settings.md#interaction), on the Behaviour tab. Both have a small length toggle beside them, to pick how much the AI writes this time.

Both only appear on the latest result that has no AI text after it yet. Once the story moves past a result, they go away. Before it writes, the AI may ask you a [clarifying question](ai-proposals.md#clarifying-questions).

## Answer Directly

In the oracles panel, **Answer directly** lets you ask a question in your own words. The AI rolls the oracles that fit, reads the result in the light of your story, and answers in a few words of prose that can go into your log.

## Actions on a Log Entry

Right-click a log entry, or long press it on a touch screen, to open its menu. Depending on the entry, it holds these AI actions:

*   **Illustrate:** Makes a picture of what the entry tells, using the recent story, the characters in it and your image style. A dialog lets you add visual details first, or you can leave it empty. It needs an image model set up in the AI settings.
*   **Animate:** Turns the entry into a short clip. On an entry with a picture, that picture comes to life. On a written entry or a roll, the clip is made from the story. It works only with OpenRouter, and only once **Video Generation** is on and a **Video Model** is picked in the AI settings. The dialog offers:
    *   **What moves** or **What the clip shows:** Optional. Leave them empty, and the AI decides from the moment in the story.
    *   **Illustrate first:** Makes a picture first and then animates it. It is slower and costs an image, but the clip sticks closer to your image style.
    *   **Length**, **Resolution** and **Sound:** Sound costs more. The dialog shows an estimate of what one clip costs.

    The clip renders in the background while you keep playing. Once it is ready, it plays inside the entry, and **Download clip** saves it.
*   **Read aloud:** A narrator voice reads the entry. It needs a voice provider in the AI settings. Afterwards, **Download reading** saves the audio and **Delete reading** removes it.
*   **Interpret:** On dice and table rolls, as described above.
*   **Show prompt:** On entries the AI wrote. See [Show prompt and Rerun](ai-proposals.md#show-prompt-and-rerun).
