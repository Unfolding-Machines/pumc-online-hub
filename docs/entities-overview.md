# Entities Overview

The Entities Overview is your command center for all the important characters, NPCs, and items in your adventure.

## Entity Types and differences

There are three main types of entities:

|                | **Characters**                                   | **Locations**                                   | **Compendium**                                   |
|----------------|--------------------------------------------------|-------------------------------------------------|--------------------------------------------------|
| **Description** | Actors in your story, both protagonists and not | Places and maps where events occur           | Collections of items, lore, rulesets, sheets, and documents in general  |
| **Is Plot Node?** | Yes, Plot Pushes invoke them as key characters       | Yes, Plot Pushes invoke them as notable places           | No, used for personal reference and lookup only                |
| **Exclusive Actions** | Can be used as "Speakers" for dialogue. PDFs extract single-page sheets. | PDFs extract single-page sheets.    | PDFs are loaded in their entirety, to allow using entire books and the PDF reader (see [PDF Reader Page](pdf-reader.md)). |


## Creating Entities

![new-entity](assets/screenshots/new-entity.png)

- **New Character/Location/Compendium**: Click the respective button to create a blank entity of that type.
- **Load template file (.pume)**: Import a previously exported entity template file to create a new entity pre-filled with the template's data.
- **Import bundle (.pumb)**: Import a bundle file containing multiple entities to add them all at once to your game.
- **Click/Search any template from the list**: Quickly create a new entity based on a predefined template, such as common character archetypes or location types.
- **Create from PDF (Compendiums-only)**: Import a PDF document to create a compendium entity using a PDF file as a reference, its cover image, and activate the PDF reader for it.
- **Create from images**: Create bulk entities through image files, each becoming the portrait of a new character or location. A separate popup allows configuring common Tags and Descriptions.
![entities-bulk](assets/screenshots/entities-bulk.png)

## Entity tab navigation basics

Entities are all characters, locations, and compendiums. You open them from the overview screen which shows all entities.

| ![entity-tabs](assets/screenshots/entity-tabs.png) | ![entity-tabs-mobile](assets/screenshots/entity-tabs-mobile.png) |
|---|---|
| Large screen (PC/Mac): full-width tabs with labels. | Small screen (mobile): compact icon-only tabs for small screens. |

Opening an entity will always open in a new tab within the entity panel area, and automatically switch to that tab.

You can switch between them using the tabs at the top of the entities panel.

### Entities Toolbar

To organize and manage your entities, the toolbar at the top of the entities panel provides various controls:

![entities-toolbar](assets/screenshots/entities-toolbar.png)

### Entities Layout and Rearrangement

The Grid overview allows rearranging the entities by press and hold to drag them into the desired order.

![entities-grid](assets/screenshots/entities-grid.png)

The List view might better fit small screen devices or large amount of entities, showing all entities in a vertical list.

Entities in the list view can be dragged using the extreme-right handle to rearrange their order.

![entities-layout](assets/screenshots/entities-layout.png)

### Entity-level Actions

![entity-actions](assets/screenshots/entity-actions.png)

#### Quick-Access Buttons

- **Open entity**: Opens the entity details view by clicking the portrait image or the open sheet icon.
- **Speak as character** (characters only): Switches the composer to speak as this character.
- **Activate/Deactive node** (characters and locations only): Toggles whether Plot Pushes (formerly Random Prompts) and other plot-related features can bring this entity into the story.
- **Add to Initiative** (when tracker visible, characters only): Adds this character to the initiative tracker for turn order management.

#### Menu Context Actions

- **Send to log**: Mentions the character in the journal log as a new entry. If cinematic mode is enabled, this will also show it on full screen overlay. Useful for "mentioning" characters in the story.
- **View images**: Opens the image viewer for this entity portrait image (just to "see it" larger).
- **Pin viewer**: Pins the main image of the entity as a floating overlay for quick access.
- **Export as PDF**: Exports the entity details as a PDF document for printing or sharing.
- **Create template**: Saves the current entity as a template for easy reuse when creating new entities.
- **Disable node**: Prevents Plot Pushes, random draws, and other plot-related features from bringing this entity into the story.
- **Delete entity**: Permanently removes this entity from your game. Use with caution!

### Initiative Tracker

The initiative tracker toggles a floating window that helps you manage turn order during combat, or even narrative (everybody gets to say or do something in some order).

![initiative-tracker](assets/screenshots/initiative-tracker.png)

You can do the following:

- Use the arrow buttons to the top to move the turn forward or backward.
- Hold and rearrange characters in the initiative order by dragging them.
- Quicly open the entity by clicking their image portrait.
- Quickly speak on their behalf (if the tracker is wide enough to show the button).
- Remove characters from the initiative order by clicking the "X" button.
- Reshuffle the order randomly by clicking the shuffle icon.
- Add "temporary" characters to the initiative for unnamed NPCs, Monsters, etc.
- Resize the tracker window by dragging its bottom-right corner.

Once the initiative tracker is visible, characters in the overview will show an "Add to Initiative" button.

![entities-initiative](assets/screenshots/entities-initiative.png)

### Filter Entities

![entities-filter](assets/screenshots/entities-filter.png)

You can only show or hide specific entities by their Tags. You can manage tags in the [Entity Details View](#entity-details-view).

### Export bundle

You can export all **FILTERED** entities as a single bundle file (.pumb) for easy sharing with others, or as a backup of your current entity set. Pressing this button will open the file save dialog.

### Opening a blank entity tab

On large display layouts, you can open a new blank entity tab by clicking the "+" button to the right of the entity tabs.

![entity-tabs-new](assets/screenshots/entity-tabs-new.png)

You can then set an entity for this tab manually.

![entity-tabs-blank](assets/screenshots/entity-tabs-blank.png)

### Closing and Rearranging Entity Tabs

To close an entity tab, click the "X" button on the tab itself, or with the shortcut **Ctrl + W**. On mobile, you can press and hold the tab to reveal the menu with the close option.

You can rearrange the order of the entity tabs by right-clicking (desktop) or long-pressing (mobile) on a tab to open the context menu, then selecting "Rearrange Tabs". Drag and drop the tabs into your desired order. Right click or long-press in any entity tab, then click "Lock" to save the new arrangement.

![entity-rearrange-menu](assets/screenshots/entity-rearrange-menu.png)

## Entity Details View

In this view you can configure the opened entity's details, including name, description, tags, images and sheets, and other journals about them.

![entity-view](assets/screenshots/entity-view.png)

### Tags
Tags are keywords that help you categorize and filter entities. You can add multiple tags to an entity to make it easier to find later from different areas of the app. The autocomplete field will suggest existing tags as you type.

### Media and Journals

Each entity has a gallery of **media** (portraits and covers, images, sheets, maps and PDFs) and one or more **journal** tabs for written notes. Adding, changing and organizing them is explained in [Entity Media](entity-media.md). For character sheets in particular, see [Character Sheets from PDFs](character-sheets.md).

