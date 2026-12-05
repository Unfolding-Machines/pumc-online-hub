# AI Possible Changes, Questions & Rerun

> **Needs the AI Assistant extra.** See [AI Assistant](ai-assistant.md) for how to unlock and set it up.

## Possible Changes

Sometimes the story settles something that your records don't hold yet: a new character walks in, a piece of lore is worked out, a clock on the board should tick forward. Beside what it writes, the AI can then offer to record it for you. These offers are possible changes: take the ones you want. **Nothing changes until you apply it.**

They can come with Build narrative, Interpret, Answer directly, Instruct with **Submit right away**, and with chat answers. Most answers come without any. A proposal can be, for example:

*   a new character, location or document;
*   paragraphs added to a journal, either to an existing tab or to a new one. The AI only ever adds to a journal and never rewrites what is there;
*   a new plot node, or a new name or notes for one the story changed;
*   a clock, track or counter set to a new value;
*   a note, a piece, an arrow, or a character placed on a board, or a character now present in a place.

**In the log**, proposals sit folded under the entry the AI wrote, in one quiet line: **Possible changes (n)**. Ignoring them costs nothing. Click the line to open it:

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

## Clarifying Questions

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

## Show Prompt and Rerun

AI entries in the log remember what they were asked for. **Show prompt** in the entry's menu shows that request: the instruction or question, the options used, what it ran on, any clarifying answer, the model and the time.

The latest AI entry in a log can also run again. Its dialog opens filled in as before. Change the instruction or the options, or leave them as they are, and click **Rerun**. The new text replaces the old one in the same place, and the old text is not kept. Any proposals from the old text go with it.

Rerun is offered while the AI entry is still recent: it must be the latest AI entry, with no more than a few entries after it. For Build narrative and Interpret, the result they ran on must still be in the log. Otherwise, Show prompt just shows the request.
