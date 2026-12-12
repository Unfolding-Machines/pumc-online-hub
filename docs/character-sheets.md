# Character Sheets from PDFs

Most game systems come with a character sheet, often as a page of a PDF. PUM Companion turns that page into a **sheet**: the same page, ready to write on during play, as you would with a pencil on paper.

Making sheets from PDFs is part of the core app. Some trackers you can place on a sheet need the [Builder Widgets](builder-widgets.md) extra; see [Image Editor](entity-image-editor.md).

Every path below is called **Sheet from PDF** and opens the same page picker. Start from wherever your PDF is.

---

## Where to Start

### On a character

Use this when you are making a character and the PDF is a file on your device.

1.  Open the character and choose **Add media**.
2.  Choose **Sheet from PDF** and pick the PDF file.
3.  [Pick the pages](#picking-the-pages). The sheet is added to the character's media.

The same menu has **Map from PDF** and **Image from PDF**, which work the same way for maps and pictures.

### From a PDF in your world's Library

Use this when you are setting up a world and want its sheets ready before any character exists.

1.  In the world's **Library**, open the menu of the PDF file and choose **Sheet from PDF**. There is no need to open the PDF first.
2.  Choose what the sheet is for: **Character**, **Location** or **Document**.
3.  [Pick the pages](#picking-the-pages) and name the sheet.

It is saved in the world's **Assets** and opens there, ready for you to place widgets on it. Every story in that world can then add it to its characters.

### From Assets

In a world's **Assets**, or in a story's **Assets**, choose **Create** → **Sheet**, then **Sheet from PDF** and pick the PDF file. The rest is the same as from the Library. **Sheet from image** is next to it, for a sheet that is a picture.

### While reading a PDF

Use this when the PDF is already open in the [PDF Reader](pdf-reader.md).

1.  Go to the page of the sheet and choose **Sheet from PDF** in the reader's toolbar.
2.  [Pick the pages](#picking-the-pages), starting from the one you are on.
3.  Choose where the pages go: **one or several** entities (the gamemaster, characters, locations or documents), **Save as reusable Asset**, or both. Each entity gets its own copy.

Picking several characters at once is the quick way to give a whole party the same blank sheet, each to fill in on their own.

> In a PDF opened with **Pop out window**, the pages can go to entities only. Use the reader inside the main window to save them as an asset.

---

## Picking the Pages

*   **The page:** Move to the page with the arrows or the slider. Sheets are often near the end of a rulebook.
*   **Number of pages:** How many pages to take, starting from the one shown. The page number above the preview shows the range taken. Use it for a sheet that spans several pages.
*   **Combine pages:** Joins the pages into one tall sheet. Leave it off to keep one sheet per page, which is easier to read and to play.
*   **Parse form-fillable PDF:** When the PDF is a fillable form, its text fields and checkboxes arrive on the sheet ready to fill in, each in its place. The number shows how many were found.
*   **Also save as reusable Asset:** Shown when you add a sheet or a map to an entity. It keeps a blank copy for your next characters. It turns on by itself for a fillable form that is still empty.

### One page, or several

When the pages are saved as an asset, what you get depends on how many there are:

*   **One page**, or several pages combined: a **sheet**. Add it to any character with **Add media**.
*   **Several separate pages:** a **whole character** that holds all of them, so the pages stay together (or a location or document, when you chose that). Create a new character from it with **Create from asset**.

See [Assets & Templates](assets-templates.md#templating-a-whole-character-or-one-sheet) for the difference.

---

## A Sheet from an Image

If your sheet is a picture rather than a PDF (a scan, a screenshot, a sheet you drew), choose **Add media** → **Sheet from image**. You can also turn any image already on a character into a sheet with **Use as sheet** in that image's menu.

---

## Playing the Sheet

A sheet opens in the [Image Editor](entity-image-editor.md) in **Sheet** mode, made for filling in forms:

*   **Text** to write in a field, as you would with a pencil;
*   **Tick** marks and **Hollow circle** to tick boxes and circle options;
*   **Widgets** for numbers that change often (hit points, coins, ammunition), boxes to check, and, with [Builder Widgets](builder-widgets.md), progress tracks, clocks and buttons that roll from the sheet.

Everything you add sits on top of the page, so the original stays clean and you can erase and rewrite as often as you like.

When the sheet is ready, press the lock button in the editor's top bar, **Play this sheet**. The layout stays in place and you only fill in fields and tick boxes. To keep a sheet in view while you write in the log, choose **Pin viewer** on it in the character's media.

### Reusing a prepared sheet

Once you've set up a blank sheet for your system, with its fields and widgets in place, keep it for your next characters with **Save as reusable Asset**. The button is in the editor's top bar while you set the sheet up, and in the sheet's menu in the character's media. From then on, every new character can get it through **Add media**.

Do this before you fill the sheet in: the asset keeps whatever is written on it at that moment.

See [Assets & Templates](assets-templates.md#templating-a-whole-character-or-one-sheet) for how this differs from saving a whole character.
