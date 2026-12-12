# Builder Widgets (Extra)

> **Paid extra: Builder Widgets.** The trackers on this page need the Builder Widgets extra, which you can unlock in the in-app store or as a DLC on your platform. A few basic widgets are free, as marked below. At a co-op table, the host's Builder Widgets are shared with everyone at the table.

Widgets are small interactive pieces you place on your sheets, maps, boards and journals: numbers you tap up and down, boxes you check, clocks that fill, buttons that roll. They turn a static sheet into one you can play directly, without a pencil and eraser.

---

## Where Widgets Go

*   **On sheets, maps and images:** In the [Image Editor](entity-image-editor.md), the **Widgets** button opens the full list.
*   **On boards:** Right-click (or long press) an empty spot of a [Canvas Board](canvas-boards.md) to add a Counter, a Progress clock, a Progress track or a Log action.
*   **In journals and the Freeform log:** In the rich editor, **Insert widget** places a Number, a Checkbox, a Progress track, a Progress clock or a Log action right in your text.

---

## The Widgets

### Free

*   **Number:** A value you raise and lower: hit points, coins, ammunition, a stat. On boards it's called a **Counter**.
*   **Check tracker:** A single box to check.
*   **Name:** A text field for a name or a short label.

### With Builder Widgets

*   **Named numbers:** Give a Number a **Variable name** (such as `str`), then write `::str::` to use its current value: in Log actions, in rolls and text you post to the log, and in random tables, in the dice formula or in a result. The value comes from the speaker's sheets, the cover first, then from the Gamemaster's. With **Show roll details** on, the roll notes which values it read and whose they were.
*   **Check tracker** with several boxes: a row of boxes to check one by one, for wounds, uses per day, or stress.
*   **Choice marker:** A set of options of which only one is marked at a time, like a radio button: a stance, a condition, a level.
*   **Progress track:** A bar of steps that you fill as something advances: a journey, a project, an investigation.
*   **Progress clock:** A circle of segments that fill one by one as trouble builds or a plan comes together. Choose how many segments (4, 6, 8 or 10).
*   **Log action:** A button that posts its text to the log, rolling whatever is in it. Write rolls as `;;2d6;;`, random tables as `{{Table name}}` and decks as `[[Deck name]]`. On a sheet, include named numbers with `::name::`, so `Roll: ;;2d6+::str::;;` rolls with the character's current strength. On boards it's also called a roll button.
*   **Random array:** A row of dice that generates a set of random values between a **Min value** and a **Max value**, with reroll. Set a **Pool size** to share out a fixed total at random. Useful for rolling up stats.
*   **Calendar:** Keeps the date of your story, in your own units: **Eras**, **Years**, **Months**, **Days** and **Intraday units** (watches, shifts, hours). With **Automatic tier jump**, the days roll over into months and the months into years as you advance it.

### With Decks & Cards

*   **Cards layout:** Lays a deck in play onto a sheet or map, with its own Draw, Shuffle and Reset. See [Decks & Cards](decks-cards.md).

---

## Working with Widgets

*   Select a widget to move it, resize it, change its color, or open its settings (label, current value, minimum and maximum).
*   **Hide editing** locks a widget's controls so it can't be changed by accident during play. Long press it to unlock it again.
*   A sheet prepared with widgets can be saved as a reusable asset and added to every new character. See [Assets & Templates](assets-templates.md#templating-a-whole-character-or-one-sheet).
