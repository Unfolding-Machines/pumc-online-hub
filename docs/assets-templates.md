# Assets & Templates: Tables, Decks, Characters & Sheets

**Assets** are the things you make once and reuse across your games: random tables, decks of cards, whole characters, locations and documents, sheets such as a blank character sheet with its widgets, and boards.

Assets are part of the core app. Decks need the [Decks & Cards](decks-cards.md) extra, and the trackers on a sheet need [Builder Widgets](builder-widgets.md), but saving and loading assets is free.

---

## Where Assets Live

By default, an asset is **Global**: it is kept on your device, in your app library, and every game can use it. Because of that, assets are not part of your game saves, and a game you export doesn't carry them along unless you choose so.

Each asset has a scope you can change:

*   **Global:** Available to all your stories and worlds. Stored in your app library, not inside a save.
*   **This world:** Available to every story in one world (see [Assets in a World](#assets-in-a-world)). Saved as part of that world.
*   **This story only:** Belongs to one game and is included in its save, so it travels with an exported game.

Assets that ship with the app are **built-in**. You can use them, but not edit or delete them.

---

## Managing Assets

In a game, the **Assets** button (the widgets icon in the top bar) opens your reusable assets, grouped by kind:

*   **Random tables**
*   **Decks of cards**
*   **Characters, locations and documents** (entity templates)
*   **Sheets & maps**, usually character sheets
*   **Boards**, see [Reusing a Board](canvas-boards.md#reusing-a-board)

From there you can create, edit, rename, sort into categories, and delete assets. Each asset can also hold an **Author**, a **Version** and **Instructions**, which is handy when you share it.

### Sharing and backing up

*   **Save asset as file** exports one asset to a file you can back up or give to someone else.
*   **Load asset file** brings one in.

The files are: `.pumt` for tables (plain `.txt` lists work too), `.pumd` for decks, `.pume` for characters, locations and documents, `.pumi` for a single sheet or map, and `.pumn` for a board.

The two that get mixed up are `.pume` and `.pumi`. A `.pume` is a whole entry: load it where you add a character, location or document. A `.pumi` is one sheet: load it from **Add media** on an entry. If you pick the wrong one, the app tells you which it is and where it loads.

---

## Templating a Whole Character, or One Sheet

This is the part players mix up most often, because both can carry a character sheet. They are different things, and they're used at different moments.

### A whole character (entity template)

This saves **the entire entry**: its name, tags and description, its journal tabs, and its media (portrait, sheets, maps and images), with everything written on them.

*   **To save one:** open the character's menu and choose **Save as reusable Asset**. The same works for locations and documents.
*   **To use one:** when you create a new character, choose **Create from asset** and pick it. You get a full copy, ready to rename and change.

Use it for a character you want to bring into another game as they are, a ready-made cast member, or a pre-filled location with its map and notes.

### One sheet

This saves **a single sheet from an entity's media**, with the widgets placed on it: the boxes, counters, tracks and clocks, set up for how the sheet is played. It does not save a character around it.

*   **To save one:** in the character's media, open the menu of that sheet and choose **Save as reusable Asset**. The same button is in the editor's top bar while you set a sheet up.
*   **To make one from a PDF:** choose **Create** → **Sheet** → **Sheet from PDF** in Assets, with no character needed. See [Character Sheets from PDFs](character-sheets.md).
*   **To use one:** on any character, choose **Add media** and pick the sheet from your assets. It is added as one more sheet on that character.

Use it for a **blank sheet of your game system**, prepared once with all its fields and widgets, then added to every new character you make. Each character then fills in their own copy.

### In short

| | Whole character | One sheet |
|---|---|---|
| What it holds | The entire entry: notes, journal tabs and media | One sheet or map, with its widgets |
| Saved from | The entity's menu | The sheet's menu, in the entity's media |
| Used with | **Create from asset**, when creating an entity | **Add media**, on an existing entity |
| Typical use | Reusing a character or place | A blank sheet for your system, reused for every character |

A good habit: prepare your system's sheet once as a **sheet** asset. For a sheet of several separate pages, make it from the PDF in Assets: it is saved as a whole character holding the pages, so they stay together. When a particular character turns out to be worth keeping, save them as a **whole character**.

---

## Assets in a World

In World building, a world has its own assets on top of your global ones. A story in that world sees three groups: global assets, the world's assets, and its own. World-owned copies are read-only inside a story; you edit them in the world's **Assets**, in its Library. You can import global assets into a world, or import the assets that belong to one of its linked stories.
