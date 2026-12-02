# World Building: Worlds, Campaigns & Stories

A single game in PUM Companion is a **Story**. **World building** is the home of many stories together: one **World** where your characters, places, lore, assets and books live, shared by every story you play in it. A character you made once can walk into your next story, and what happened to them there can come back to the world.

World building is part of the core app. Its AI tools need the [AI Assistant](ai-assistant.md) extra.

It works as a hierarchy:

*   **World:** The setting as a whole, with its **World Scope**, its library and its assets.
*   **Campaign:** A run of stories in that world that follow each other, with its **Campaign Scope** and a **Timeline** of chapters.
*   **Story:** One game you play, with its own **Plot Scope**, log and plot.

---

## Creating a World

On the main menu, choose **New world**, give it a name, a one-line subtitle and a cover. You can link stories you already have right away (**Link stories**), copy settings from one of them, and pick which of their characters, places and lore to copy into the world's library. All of this can also wait.

A standalone story can join a world later with **Move to world**.

---

## The Four Modes

A world has four modes, and like everywhere else in the app, a **log panel** and an **oracle panel** beside them:

*   **Campaigns:** Your campaigns and their **Timeline** of stories, plus the **World Scope**, **Campaign Scope** and **World Rulebook**. From here you start a **New story**.
*   **Library:** The world's characters, locations, documents, boards and media, sorted in folders and tags. This is the world's canon.
*   **Assets:** Reusable tables, decks of cards, entity and image templates, and **Sourcebooks** (book indexes the AI can read). World assets are available to every story in the world. See [Assets & Templates](assets-templates.md).
*   **AI Assistant** (with the extra): The world's chat, to plan, brainstorm and check continuity against your canon.

---

## Starting a Story in a World

**New story** walks you through a few steps:

1.  **Name this story**, and choose whether it continues a **Previous story** of the campaign or starts fresh.
2.  **Entities from the world library:** Pick the people, places, notes and files to copy into the story.
3.  From the previous story, if any: its entities, and the plot nodes to carry along.
4.  **Review and create.** You can also carry over the **Gamemaster** and the **AI preferences**.

With the AI Assistant, **Draft with AI** writes the rest from the world: its scopes, library, books and earlier stories. See [Creating a Story with AI](ai-assistant.md#creating-a-story-with-ai-draft-with-ai).

Inside the story, the World Scope and Campaign Scope show as read-only tabs on the Gamemaster, and the AI reads them as background. See [What the AI Knows About Your Story](ai-assistant.md#what-the-ai-knows-about-your-story).

---

## Keeping the World Up to Date (Sync)

Stories change things. Say the world's library holds **King John**, and you bring him into a new story. In that story he gains experience and a scar. When the story is done, you want the world's King John to have them too.

*   **Sync from story:** Right-click King John in the world's library and choose **Sync from story**. The world's entry is replaced by the story's version: journals, images and name. Its folder stays where it was. If the app can't be sure which story entry is the same person (only the name matches, or the name is only similar), it says so and lets you pick.
*   **Sync folder from story** does the same for a whole folder.
*   **Update from story** updates many world entries at once from a story, taking what happened in the story as the newest version.
*   **Promote to Canon** brings new people, places and lore from a story into the world's library for the first time.

It works the other way too: in a story, **Update from world** on an entity takes the world's newer version.

---

## Backups

A world can use Cloud Sync of its own, and can be exported and imported as a `.pumw` file. Linked stories are saved and synced separately.
