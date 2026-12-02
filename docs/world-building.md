# World Building: Worlds, Campaigns & Stories

A single game in PUM Companion is a **Story**. **World building** is where many stories live together: one **World** that holds the characters, places, lore, assets and books they share. A character you made once can walk into your next story, and what happened to them there can come back to the world, so the world grows with every story you play in it.

World building is part of the core app. Its Assistant and its AI drafting need the [AI Assistant](ai-assistant.md) extra, and Daydreaming needs the [Crystal Theme](crystal-theme.md).

---

## Worlds, Campaigns and Stories

Think of it as three levels, each with a scope that tells you (and the AI) what it is about:

*   **World:** The setting as a whole. Its **World Scope** holds the truths every story in it shares, the **World Rulebook** the rules you play by, and **World Lore** what is known of its past.
*   **Campaign:** A run of stories that follow each other in that world. Its **Campaign Scope** holds the arc that ties them together. A world can hold several campaigns.
*   **Story:** One game you play, with its own **Plot Scope**, log, plot track and plot nodes, exactly as a standalone story.

The scopes are explained, together with how the AI uses them, in [What the AI Knows About Your Story](ai-context.md#the-three-scopes).

---

## Creating a World

On the main menu, next to **Solo storytelling**, choose **New world**. Give it a name, a one-line subtitle and a cover, then **Create & Open**.

When the world opens for the first time, it offers to bring in what you already have:

*   **Link stories:** Pick stories you've played to make them part of this world. Optionally, copy the settings of one of them into the world (for example its AI preferences or its look).
*   **Import from stories:** Pick the people, places and lore of those stories to copy into the world's library.

You can also **Do it later**. A standalone story can join a world at any time with **Move to world**.

---

## Inside a World

A world opens with its sidebar on the left, and the same **log panel** and **oracle panel** as everywhere else in the app (see [Log Panel](log-panel.md#where-you-find-a-log) and [Oracles](oracles.md)). The sidebar has four parts.

### Stories

Your campaigns and the stories in each:

*   **World overview:** The world's cover, its World Scope, World Rulebook and World Lore, and what the world holds (characters, locations, documents, images, notes, PDFs), with your total playtime and words written.
*   **Campaigns:** Each campaign has its own overview with its **Campaign Scope** and its stories in order. **New campaign** adds one, and stories can be moved between campaigns with **Move stories to…**.
*   **A story:** Click it to see how it went: playtime, words, dice rolls and oracle consults, its last plot beat and current scene, and who appears in it. Its entries are marked **World Canon** (they come from the world's library) or **Story Local** (they exist only in that story). **Play story** opens it.

From here you also **Link a story**, **Unlink story**, or start a **New story** (see below). A linked story that isn't on this device shows as **Not on this device**; **Reconnect story** finds it again.

### Library

The world's canon: its **Characters**, **Locations**, **Documents**, **Images**, **Notes**, **PDFs** and [boards](canvas-boards.md). Each entry works like it does in a story, with its media and journals (see [Entity Media](entity-media.md)).

*   Sort entries into **folders**, or switch to **Tag view** to browse by tag. Star entries to keep them under **Favorites**.
*   **Search** finds entries, and **Select many** acts on several at once.
*   Selected entries can be exported together as a `.pumb` bundle, to bring them into another world or story.

### Assets

The world's reusable material, shared by every story in it: random tables, decks of cards, entity and image templates, and **Sourcebooks** (PDFs prepared for the AI). You can import your global assets into the world, or the assets that belong to one of its stories. See [Assets & Templates](assets-templates.md#assets-in-a-world).

### Assistant

With the AI Assistant extra, the world has a chat of its own. It reads your world's canon, scopes and books, so it's the place to plan the next story, check whether a new idea fits what's already established, or brainstorm factions, places and people.

---

## Starting a Story in a World

**New story**, from the sidebar or a campaign, walks you through a few steps:

1.  **Name this story**, and choose whether it continues a **Previous story** of the campaign or starts fresh.
2.  **Entities from the world library:** Pick the people, places, notes and files to copy into the story. Nothing is required.
3.  If it continues a previous story: its entities, and the plot nodes to carry along. Plot nodes bring their linked entries with them.
4.  **Review and create.** You can also **Bring over the gamemaster** and **Bring over AI preferences** from the previous story.

With the AI Assistant, **Draft with AI** writes the rest of the new story from the world: its scopes, library, books and earlier stories. See [Creating a Story with AI](ai-draft-game.md).

Inside the story, everything works as in any other game. The World Scope and Campaign Scope show as read-only tabs on the Gamemaster. Whenever you need more from the world while playing, **Import from World** brings in another entry from its library.

---

## Keeping the World Up to Date

Stories change things. Say the world's library holds **King John**, and you bring him into a new story. In that story he gains experience and a scar. When the story is done, you want the world's King John to have them too.

*   **Sync from story:** Right-click King John in the world's library and choose **Sync from story**. The world's entry is replaced by the story's version: its journals, images and name. It stays in its folder. If the app can't be sure which entry in the story is the same person (only the names match, or they are only similar), it says so and lets you choose.
*   **Sync folder from story** does the same for a whole folder, and the sync button at the top of a library section does it for every entry of that kind.
*   **Promote to Canon:** People, places and lore that were born in a story (**Story Local**) can become part of the world. In the story's overview, choose **Promote to Canon** and pick what to bring in.

It works the other way too: in a story, **Update from world** on an entry takes the world's newer version, for example after you rewrote a character's background in the world.

---

## Daydreaming

With the [Crystal Theme](crystal-theme.md#daydreaming-in-world-building), **Start Daydreaming** shows your world's portraits, covers and lore in turn, to think, prepare, or simply enjoy your setting.

---

## Saving and Backups

A world is saved as you go, like a story. It can use [Cloud Sync](pum-cloud-backup.md) of its own, so it follows you to your other devices, and **World actions** lets you export it as a `.pumw` backup. Linked stories are saved and synced separately, as their own games.
