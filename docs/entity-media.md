# Entity Media: Images, Sheets, Maps, PDFs & Journals

Every character, location and document has two places for what you know about it: its **media**, a gallery of pictures and files, and its **journals**, tabs of written notes. This page shows how to fill both.

Everything on this page is part of the core app. Generating pictures needs the [AI Assistant](ai-assistant.md) extra, and some widgets on sheets need [Builder Widgets](builder-widgets.md).

---

## The Four Kinds of Media

Each item in an entity's media is one of four kinds. The kind decides how it opens and which tools it offers first:

*   **Image:** A portrait, a cover, a scene, a handout. It opens in the [Image Editor](entity-image-editor.md) with painting and photo tools.
*   **Sheet:** A form you fill in during play, usually a character sheet. It opens in the Image Editor with tools to write, tick and track.
*   **Map:** A place to move around in. It opens in the Image Editor with tokens, a grid and a ruler.
*   **PDF:** A whole document, such as a rulebook, a sourcebook or an adventure. It opens in the [PDF Reader](pdf-reader.md).

**The kind also matters to the [AI Assistant](ai-assistant.md).** When the AI plays by the rules (for example Instruct with **Use mechanics**, or Interpret on a roll), it reads a character's **sheets** for their stats and what you filled in. A portrait or cover tells it what someone or something looks like. So a character sheet added as an image or a map is not read as a sheet: set it to **Sheet** with **Use as sheet**, and the AI knows where to find the character's numbers.

An entity can hold up to 20 items. The first image is its **portrait** (for characters) or its **cover** (for locations and documents), the picture shown wherever the entity appears.

---

## Adding Media

Open the entity and choose **Add media**. The dialog offers what fits that kind of entity:

*   **Set portrait** (characters) or **Set cover** (locations and documents): Pick the picture that represents the entity.
*   **Add Image:** Add a picture from your device.
*   **Sheet from image:** Add a picture as a sheet, for example a scan or a photo of a paper character sheet.
*   **Sheet from PDF:** Pick a PDF, then the page or pages of the sheet. Several pages can be **combined** into one sheet, and a fillable form keeps its fields. **Also save as reusable Asset** keeps a blank copy for your next characters. See [Character Sheets from PDFs](character-sheets.md).
*   **Map from image** and **Map from PDF:** The same, for maps.
*   **Image from PDF:** Take a page of a PDF as a picture. (Shown for entities that don't offer sheets and maps.)
*   **Add PDF:** Add a whole PDF, to read it in the PDF Reader, prepare it as a book for the AI, or take sheets and tables from it later.
*   **Paste image:** Shown when there is a picture on your clipboard.
*   **Your saved assets:** Below the buttons, the dialog lists your image assets, such as a blank sheet you prepared for your system. Pick one to add a copy. See [Assets & Templates](assets-templates.md).

With the AI Assistant, **Generate image** makes a new picture of the entity from its description and your image style. It is made in the background; a small tile with a stop button shows it is on its way.

---

## Managing Media

Right-click an item in the gallery (or long press it) for its menu. Depending on its kind:

*   **Fullscreen view:** Look at it large.
*   **Fullscreen edit:** Open it in the Image Editor.
*   **Send to log:** Post a copy of it to the log. Later changes to the entity's copy don't change the one in the log, and the other way round.
*   **Place on board:** Put it on the [Board tab](canvas-boards.md), when you use one.
*   **Pin viewer:** Keep it floating on screen while you play (see below).
*   **Use as sheet**, **Use as map**, **Use as image:** Change its kind. A picture you added as an image becomes a playable sheet, and so on.
*   **Set as cover:** Make it the entity's main picture.
*   **Duplicate image** or **Duplicate sheet:** Make a copy, for example to try something without touching the original.
*   **Save as reusable Asset:** Save it, with everything on it, to add to other entities later. See [Assets & Templates](assets-templates.md#templating-a-whole-character-or-one-sheet).
*   **Download image** or **Download PDF:** Save it to your device.
*   **Configure AI use** (PDFs): Prepare the PDF as a book the AI can read. See [Books](ai-context.md#books).
*   **Delete image**, **Delete sheet** or **Delete PDF.**

### Pinned pictures

A pinned picture floats over the game while you play, so a map or a sheet stays in view while you write in the log. Pin as many as you like:

*   drag it to move it, and drag its corner to resize it;
*   click it to see it larger;
*   close it with its **X**.

### Playing a sheet

When you open a sheet, the lock button in the editor's top bar reads **Play this sheet** (**Play this screen** on the gamemaster). Locking the layout keeps everything in place, so during play you only fill in fields and tick boxes, without moving them by accident. Unlock it to rearrange the sheet.

---

## Journals

Journals are the written side of an entity: background, notes, secrets, what happened last time you met them. Each entity starts with one journal tab: **Journal** for characters, **Description** for locations, **Document** for documents, and **Notes** for the gamemaster.

*   **New tab** adds another journal, for example "Secrets", "Inventory" or "Session notes".
*   Right-click a tab (or long press it) to **Rename** it, **Arrange** the tabs, **Lock** it against accidental edits, or **Delete** it. The app always asks before deleting a journal.

Journals use the rich editor, with headings, lists, tables, links to other entities and pages, and widgets such as numbers and checkboxes (see [Builder Widgets](builder-widgets.md)). The AI writing actions are in its toolbar too (see [AI Assistant](ai-assistant.md)).

The **Gamemaster** can also have two special tabs: **Plot scope**, what your story is about, and **Rulebook**, the rules the AI should know. See [What the AI Knows About Your Story](ai-context.md).
