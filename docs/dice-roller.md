# Dice Roller & Colored Dice

The dice roller sits in the log panel; turn it on with **Show dice roller** in Settings, Log area, or with the floating dice button. Tap dice to add them to the roll, set a modifier, and press **Roll**. The result lands in your log.

The dice roller and its customization are part of the core app. Rolling animated 3D dice needs the [3D Dice](3d-dice.md) extra; once it is unlocked, turn on **Use 3D dice** in Settings.

---

## Customizing the Roller for Each Game

Every game can have its own roller. While no dice are picked, a **settings button** shows by **Roll**: it opens **Customize the dice roller**, where you choose:

*   **Which dice show**, and in what order. Fate and narrative dice are off until you tick them in.
*   **Colored dice** (see below).
*   **Roll buttons** (see below).

**Restore defaults** brings back the usual dice in their usual order and removes this game's colored dice and roll buttons. Worlds, and co-op tables and Analog Mode on your device, have a roller setup of their own.

---

## Colored Dice

Many game systems ask you to roll dice of different colors together: two red d6 for danger and two green d6 for your skill, a black die beside a white one, and so on. A **colored die** is made for that.

1.  Open **Customize the dice roller** and choose **Add a colored die**.
2.  Give it a **Name** (such as "Danger"), choose its **Die** (d6, d10…), and pick its **Color**.
3.  It appears on the roller as a die of its own.

A colored die rolls like its base die but **counts on its own**, so the same d6 can stand for different things in one roll. In the log, its faces show in its color and under its name. With 3D dice, it lands on the table in that color.

You can edit a colored die's name and color later. Changing its base die makes it a new die; earlier rolls in the log keep showing as they were.

---

## Roll Buttons

A **roll button** is a shortcut you make yourself: a label on the roller that posts a text to the log when tapped, rolling whatever is in it. Choose **Add a roll button**, give it a **Label**, and write what is **Posted to the log**:

*   `/r 2d6+1` rolls a formula; `;;1d20+3;;` rolls inside any text;
*   `{{Table name}}` rolls on a random table, and `[[Deck name]]` draws from a deck;
*   any formatting you use in the log.

Two placeholders make a button behave like a die: **X** is how many times you tap the button before pressing Roll, and **M** is the roller's modifier. So `/r Xd6+M` rolls as many d6 as you tapped, plus the modifier. A `/g` dice pool takes X too.

See [Dice Formula Expressions](dice-formulas.md) for everything a formula can do.

---

## Rolling Tension

**Rolling tension**, in Settings, Log area, lets 2D dice tumble on screen before they land, and the result waits for them:

*   **Off:** Results appear at once.
*   **Land together:** All dice tumble, then land at the same time.
*   **Land one by one:** Each die lands in turn, for that slow build-up of a big roll.

**View** on a roll entry plays the roll again.
