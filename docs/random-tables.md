# Random Tables

Random Tables are a powerful way to generate inspiration, events, loot, or answers in your game. PUM makes it easy to create, import, and use random tables for any purpose.

## What are Random Tables?
A random table is a list of possible results. When you roll on the table, you get a random entry—perfect for oracles, encounters, or creative prompts.

## Creating Tables
- Create your own tables in the app, or upload from a `.txt` file.
- Use the `.pumt` format for community-shared tables.
- Find the Random Tables menu in the oracles panel.

## Table Formats & Examples
### Simple Table
```
Result 1
Result 2
Result 3
```

### Weighted Table
To give some results better odds, start each line with the range of rolls it covers and a pipe (`|`):
```
1-10|No way!
11-50|No
51-90|Yes
91-100|Extreme yes!
```
Here *No way!* and *Extreme yes!* each come up 10% of the time, *No* and *Yes* 40%. Each range starts one above where the previous one ends, so a table that lists shares, such as 40, 20, 20, 10 and 10, becomes 1-40, 41-60, 61-80, 81-90 and 91-100. `00` counts as 100, so `91-00` works too.

**Shorter form:** the app only reads the top of each range, so you can write just that number. This table rolls exactly like the one above:
```
10|No way!
50|No
90|Yes
100|Extreme yes!
```
Many tables you import are written this way. The numbers keep adding up down the table, so they aren't each line's share, and two lines with the same number can't both come up.

**Which roll picks the line:**
- With the dice formula left empty, the table rolls from 1 up to its highest number.
- With a dice formula, its total picks the line. For 2d6, the ranges run from 2 to 12, such as `2-4|…` up to `11-12|…`.
- A roll above the highest number gives the last line, and one below 1 gives the first.

### Modifiers in the Dice Formula
A dice formula can add a value that changes from roll to roll. Write it as a name between double colons, such as `2d6+::charisma::`.

- If the speaker's sheet, or the Gamemaster's, has a Number with that **Variable name**, the roll uses its current value (see [Builder Widgets](builder-widgets.md)).
- Otherwise the app asks before rolling, with a counter for each value, starting at 0. **Roll** uses what you set; closing the window any other way cancels the roll.
- Rolling the same table several times at once, such as `3d{{Reactions}}`, asks only once.

A result can show a sheet value in its text too, such as `You earn ::coins:: coins`.

### Show the Roll in a Result
Write `::result::` in an entry to show the roll that picked it:
```
1-50|You find {{Treasure}} (rolled ::result::)
51-100|You find {{Supplies}} (rolled ::result::)
```
`result` always means the table's own roll, so a sheet value can't be named `result`.

### Nested Table
```
Roll in Weapons table: {{Weapons}} and in Armors table {{Armors}}
```

### Weighted & Nested Table
```
1-10|No way! also {{Side effect}}
11-50|No
51-90|Yes
91-100|Extreme yes! also {{Side effect}}
```

## Copying Tables from a PDF with AI (Extract from PDF)

> **Needs the AI Assistant extra**, and an AI model that can read images. Without one, the button says "No configured model can read page images."

Many rulebooks and supplements are full of random tables. Instead of typing them in, the AI can read them off the PDF page and turn them into random tables for you, ready to roll.

**From the tables list:**

1.  Open your random tables, where you create new ones, and choose **Extract from PDF**.
2.  **Choose a PDF**: one already in your game, or **Browse file…** for one on your device.
3.  Pick the page with the tables. You can take up to four pages in a row, for tables that run over a page break: set **Number of pages**, and the page number above the preview shows the range taken.
4.  The AI reads the pages and lists the tables it copied. Click one to check it. Use the trash icon to discard a table you don't want (the undo icon brings it back), or **Discard all**. Discarded tables are removed when you close the list.

**From the PDF Reader:** while reading a PDF, go to the page with the tables and choose **Extract tables** in the toolbar. The same steps follow, starting from that page. In a two-page layout, both pages showing are taken.

Each table gets its name from the page (or the PDF's name, if it has none) and keeps its dice, so a table printed for 2d6 rolls as 2d6. When the book adds a value to the roll, the table may keep it as a modifier, such as `2d6+::charisma::` (see [Modifiers in the Dice Formula](#modifiers-in-the-dice-formula)); if it doesn't, you can add one in the dice formula yourself. Its description records where it came from, such as "From *Book*, p. 42". The new tables belong to this story; in World building, to the world. You can move them to your global assets later (see [Assets & Templates](assets-templates.md)).

If a page holds no tables, the app says so and nothing is added. The AI is careful, but check a long or oddly laid out table once before you rely on it.

## Tips
- Share your tables with the community!
- Use tables for anything: NPCs, locations, plot twists, treasures, and more.
- Download and remix tables from other players.

---

Next: [Decks & Cards](decks-cards.md)
