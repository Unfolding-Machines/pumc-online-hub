# Log Panel

The Log Panel is your adventure’s living journal. Write your descriptions and dialogue. Play results, oracle answers, dice rolls, add images and audio notes, and draw cards all land here in a scrollable timeline so you can replay, edit, or react to anything that happened during your session.

![log-panel](assets/screenshots/log-panel.png)

## Where You Find a Log

A log panel is there wherever you play or prepare:

- **In a story**, the full log described on this page: several logs, Entries or Freeform, plot beats, and every entry action.
- **In World Building**, the world log: a simpler record for notes, rolls and oracle answers while you build your world. You can edit entries and clear the log. When the AI drafts a new story in that world, it reads your latest world log notes.
- **In Analog Mode** and at a **co-op table**, a log of the rolls, oracle answers and notes of that session.

## Log File Manager
- Tap the header badge (the receipt icon + log name) to open the log selector dialog. Pick any log, rename it, delete an unused one, or add a fresh log so different scenes or campaigns stay organized.
- The dialog lists every log file, highlights the Main Log, and lets you rename, remove, or create logs without losing existing entries. Empty log slots show up immediately after creation.

![log-panel-files](assets/screenshots/log-panel-files.png)

To create a new log file, write a New log name and press "add". To switch to a different log file, just tap its name in the list.
To edit a log's name, tap the pencil icon beside it, change the name, and press "edit".

Considerations:

- Each game has one Main Log that can’t be deleted.
- Logs that contain plot beat advancements can’t be deleted to avoid losing story progress (you may undo the advancements first if needed).
- Organize the logs under your own naming scheme (e.g., by session date, scene name, or chapter, important event, world building, etc.).
- **Move to log** in an entry's menu moves it to another log; with **Select many** you can move several entries at once.
- **Clear log** deletes all entries of a log but leaves your plot progress unchanged.

## Entries or Freeform: Two Kinds of Log

When you create a new log, you choose how you want to write in it:

- **Entries** (the default): Play-by-play journaling. You speak as your characters, and every roll and oracle answer gets its own entry, in the order you play. Clear structure, great for dialogue, and every entry has its own menu of actions.
- **Freeform**: Prose journaling. The log is one page you write freely in the rich editor, like a chapter of a book, with oracle answers, rolls, tables and widgets placed right in your text. More freedom, less structure: you are not tied to a timeline of separate entries.

You can mix both in one game, for example a Freeform log for the story and an Entries log for a session's rolls. To make new games start their Main Log as a freeform page, turn on **Freeform main log** in Settings, Log area. Existing games keep theirs.

## Playing Plot Beats (Plot Pushes and Plot Nudges)
The log panel has two buttons for the Plot Beats of Plot Unfolding Machine: **Plot push** and **Plot nudge**. On narrow screens they share one **Plot beat** button, which opens a menu with **Push** and **Nudge**.

![plot-beats](assets/screenshots/plot-beats.png)

A **Plot Nudge** (formerly Modified Proposal) bends an idea you already have, while a **Plot Push** (formerly Random Prompt) brings something new: a random event, or one of the Plot Nodes you manage in the Plot Nodes panel (go to: [Plot Nodes](plot-nodes.md) to learn more). The tables are in [Plot Beats](rules-plot-beats.md).

Generated Plot Beats are added to the log as entries with a special highlight and an "Advance" button. When you confirm that a plot beat has occurred in your story, tap "Advance" to promote it to the active plot track. This helps keep your story organized and ensures that your plot progresses smoothly (go to: [Plot Tracks](plot-tracks.md) to learn more).

## Log area and log entries

The log area displays all entries in chronological order. Each entry can contain text, images, audio notes, dice rolls, oracle answers, and card draws.

![log-entries](assets/screenshots/log-entries.png)

Interacting with log entries can be done through the three-dot menu or by long-pressing on the entry (on touch devices). This opens a context menu with various actions you can perform on the entry:

- **View**: Opens the entry in Visual Cinematic Mode for replaying text and examining attached media.
- **Pin Viewer/Cards** (with images): Pins images or card stacks to the board as overlays for quick access.
- **Insert**: Adds a new blank entry after the selected one and begins editing automatically.
- **Copy**: Copies the entry's content for pasting elsewhere.
- **Edit**: Switches the composer into edit mode for that entry.
- **Describe** (for oracle/dice rolls): edit mode for adding additional context or description.
- **Reroll** (if random entry): Re-invokes the original oracle or dice roll.
- **Download** (with media): Saves attached audio or image files to disk.
- **Delete** (if allowed): Removes the entry entirely.
- **Advance** (for plot beats): Promotes a user text entry as a confirmed plot beat.
- **Rollback** (for plot beats): Undoes a plot beat advancement.
- **Change speaker**: Credits the entry to another character, or the gamemaster.
- **Select many** and **Move to log**: Select several entries to copy, move or delete them together, or move one entry to another log.
- **Send cards** (with cards): Adds the card pictures to an entity's media. See [Decks & Cards](decks-cards.md).

With the [AI Assistant](ai-assistant.md) extra, the menu also holds:

- **Illustrate**: Makes a picture of what the entry tells.
- **Animate**: Turns the entry or its picture into a short clip (OpenRouter only).
- **Read aloud**: A narrator voice reads the entry.
- **Interpret** (on dice and table rolls): The AI tells what the roll means for your story.
- **Show prompt**: On AI entries, shows what they were asked for, and reruns the latest one.

These are explained in [Actions on a Log Entry](ai-writing.md#actions-on-a-log-entry).

There may also be section titles which are fixed:

![log-sec-header](assets/screenshots/log-sec-header.png)

This can be toggled with the Log Setting "Show section titles".

## Log Area Settings

There are several settings to customize the log area experience. Access these settings by clicking the hamburger menu in the top-right corner of the screen, settings, then "Log area" tab.

![log-settings](assets/screenshots/log-settings.png)

1. **Show Word Count** – Displays live word counts for the entire journal written by the player. It only counts the text part of entries, i.e. not the text generated from dice rolls, random tables, or oracle answers.
2. **Show GM Portrait** – Displays the GM avatar alongside game-master entries.
3. **Show Character Portraits** – Shows character portraits by each entry when available.
4. **Show Timestamps** – Adds timestamps to each entry in the timeline.
5. **Use 24h Timestamp** – Switches timestamps between 12h and 24h format.
6. **Show Section Titles** – Displays section headings when the plot track inserts them.
7. **Confirmed Plot Beats** – Shows/hides the “Advance” cue that promotes relevant entries.
8. **Show Dice Roller** – Toggles the roller widget below the timeline.
9. **Include Roll Details** – Appends formulas and dice details to each dice-roll entry when enabled.

## Entry Writing and Editing (input)

![log-input](assets/screenshots/log-input.png)

This is where you write new, edit existing, and submit log entries. It supports basic **Markdown** formatting for text styling:

| Feature                | Markdown Example                      | Keyboard Shortcut        |
|------------------------|---------------------------------------|-------------------------|
| **Bold**               | `**bold text**`                       | Ctrl+B / Cmd+B          |
| *Italic*               | `*italic text*`                       | Ctrl+I / Cmd+I          |
| Header 1               | `# Heading 1`                         | N/A                  |
| Header 2               | `## Heading 2`                        | N/A                  |
| Header 3               | `### Heading 3`                       | N/A                  |
| Left-aligned Header 2  | `##l A new Day`                       | N/A                     |
| Bullet List            | `- Item one`<br>`- Item two`          | Press enter to auto-add new item            |
| Number List            | `1. First`<br>`2. Second`             | Press enter to auto-add next number            |
| Code Line              | `` `inline code` ``                   | N/A                  |
| Code Block             | <pre>```multi-line text paragraph```</pre> | N/A            |

### Speaker/Microphone Button

**Microphone Input Disabled**

For video streamers who wish to "show" who is speaking, press and hold this button to visually show the portrait of the speaker character over the screen until you release. It does not do anything to the log entry itself.

**Microphone Input Enabled**

The speaker button will become a microphone button. Press and hold to record audio input for the log entry. Release to stop recording and attach the audio clip to the entry.

To enable voice notes, go to Settings → Microphone Input and toggle it on, then choose your preferred input device.

![voice-notes](assets/screenshots/voice-notes.png)

## Dice Roller
Enable the Dice Roller by clicking the floating dice icon at the bottom right of the log panel. To choose which dice it shows, add colored dice and make roll buttons, see [Dice Roller & Colored Dice](dice-roller.md).

If you have the [3D Dice](3d-dice.md) extra enabled, you will see the enhanced roller with 3D dice icons, and if imported, any custom dice you have added. You may scroll horizontally to see all available dice types.
