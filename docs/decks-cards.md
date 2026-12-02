# Decks & Cards (Extra)

> **Paid extra: Decks & Cards.** Everything on this page needs the Decks & Cards extra, which you can unlock in the in-app store or as a DLC on your platform. Without it, the Cards tab and card draws are not available.

Decks let you shuffle your own pictures into a pile and draw from them as you play: tarot cards, location cards, character portraits, item cards, prompts you designed yourself. Any set of images can become a deck.

With the extra active, the **Random Tables** section of the Oracles panel becomes **Tables & Cards**, with a **Cards** tab.

---

## Creating a Deck

1.  In the Oracles panel, open **Tables & Cards**, then the **Cards** tab.
2.  Open **Configure decks** and choose **Create deck**.
3.  Give it a name and use **Add cards** to pick your images (.jpg or .png). Each image becomes one card.
4.  Right-click a card (or long press it) and choose **Set as deck cover** to pick the picture shown on the back of the pile.
5.  Set how the deck plays (see below), and save.

A deck you create is an **asset**: like your tables, it is kept on your device and can be used in any of your games. See [Assets & Templates](assets-templates.md) for managing, sharing and importing them.

### Deck settings

*   **Deck type:**
    *   **Draw pile:** The classic deck. Cards come off the top of a shuffled pile, at random.
    *   **Selectable cards:** A gallery. Instead of drawing blindly, you browse every card and pick the ones you want. Good for a set of location cards, a cast of characters, or anything you want to look through rather than leave to chance.
*   **Random flip:** Whether cards can come out turned: **No flipping**, **Vertical flipping** (upside down, as reversed tarot cards), or **Full flipping**.
*   **Drawn cards:** Where a drawn card goes:
    *   **Play it to the log:** The card appears in your log as an entry, right away.
    *   **Give to a hand:** The card goes into someone's hand instead, and stays there until it is played. See [Hands](#hands) below.

---

## Playing a Deck

To use a deck in a game, bring it into play: in the Cards tab, open **Configure decks** and pick the deck from the list. The deck now has its own pile in this game, which remembers what has been drawn.

On a deck in play you can:

*   **Draw:** Take the next card from the pile.
*   **Shuffle:** Shuffle the cards still in the pile.
*   **Reset:** Put every card back and shuffle, as a fresh deck.
*   **Browse:** On a **Selectable cards** deck, open the gallery of all its cards.

When the pile runs out, the deck says **Deck depleted**. Reset it to play again.

### Drawing from text

You can also draw from a deck by name wherever the log reads rolls and draws: typed in the log input, in a roll button, or in a Log action on a sheet. Write `[[Deck name:2]]` to draw two cards from that deck. The same syntax works in random tables, so a table result can draw a card.

### Cards in the log

A card entry in the log shows its pictures. From the entry's menu you can:

*   **Pin cards**, to keep them floating on screen while you play;
*   **Redraw card**, to replace a card with a new one from the same deck;
*   **Send cards** to a character, location or document, which adds the card pictures to its media.

---

## Hands

A hand holds cards that were drawn but not played yet: cards the gamemaster keeps up their sleeve, or cards each character holds.

When a deck is set to **Give to a hand**, each draw asks **Who receives?**: the gamemaster or one of your characters. The cards go to that hand quietly, without a log entry. A small hand button appears on screen whenever any hand holds cards. Open it to see **Cards in hand**, with a filter by holder. Double-click or right-click a card to view it.

For the cards in a hand you can:

*   **Play** a card to the log, credited to whoever held it;
*   **Give to…** another holder;
*   **Give back** to the deck: **On top**, **At the bottom**, or **Shuffled in**;
*   **Discard** it.

You can select several cards at once and act on all of them together.

---

## Selectable Cards Decks

A **Selectable cards** deck has no blind draw. **Browse** opens the gallery of its cards, and you pick what to show:

*   **Play** the chosen cards to the log;
*   **Give to…** a hand;
*   **Mark used** to grey out a card you already used, and **Unmark used** to bring it back;
*   see who holds a card (**Held by**), and **Take back** a card from a hand.

This suits decks you consult rather than shuffle: a map of districts, the faces of a cast, a set of moves you choose from.

---

## Cards Elsewhere

*   **On sheets and maps:** The **Cards layout** widget of the [Image Editor](entity-image-editor.md) lays a deck in play onto a sheet or map, with its own Draw, Shuffle and Reset.
*   **In Analog Mode:** Your decks can be used in [Analog Mode](pum-analog-mode.md) as well.
*   **In co-op:** At a co-op table, hands are shared, so every player sees who holds what.
