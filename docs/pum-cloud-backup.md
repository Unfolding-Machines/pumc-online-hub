# Cloud Sync & Backups (Google Drive, iCloud)

Play on your desktop in the evening and pick up on your phone the next day: **Cloud Sync** keeps your games and worlds up to date across your devices, through your own **Google Drive** or **iCloud**. On top of that, **backups** keep whole copies of a game in one file, for safekeeping or to send to someone.

Cloud Sync and backups are part of the core app.

---

## Setting Up Cloud Sync

Do this on every device you play on, with the **same account**:

1.  Open **Settings** and the cloud tab.
2.  Turn on **Enable cloud save**.
3.  Choose the **Cloud provider**:
    *   **Google Drive:** Works on every platform. Recommended for playing across, say, a Windows computer and an Android phone.
    *   **iCloud:** Apple devices only, and iCloud Drive must be on.
4.  **Login to Google Drive** or **Connect to iCloud**.
5.  Make sure **Cloud Sync** is on.

Then turn Cloud Sync on for each game you want on your other devices. In a game, open the menu and choose **Backup/export game**, and switch on **Cloud Sync for this game**. A game with it off stays on that device only. Worlds have the same switch for themselves.

---

## How Playing Across Devices Works

*   **While you play,** your changes upload on their own, a short while after you make them. **Cloud Sync interval** in Settings sets how long that wait is.
*   **When you open a game,** the app first checks the cloud and brings in what you played on your other devices. A short "Checking the cloud for game updates…" shows while it does.
*   **On a new device,** your synced games appear in the list of Cloud Sync games as **Not on this device**. Open one to download it. **Update games** brings all your games up to date at once.
*   **When you quit,** the app finishes uploading first. You can choose **Quit without uploading** if you must, and the upload continues the next time you open the app.

**One device at a time.** Cloud Sync keeps your devices in step between sessions, not live. Close the game on one device before you play it on another, and give it a moment to upload.

### Offline

You can play a synced game offline. The app warns you that your changes will differ from the cloud until you reconnect. Once you are back online, they upload as usual, unless you also played the same game on another device in the meantime (see below).

### When two devices disagree

If the same game changed on two devices without syncing in between, the app asks you, when you open it, which version to keep:

*   **Keep this device's version**
*   **Use the cloud version**
*   **Keep both**, which keeps each as its own game

You can also **Pause sync for this session**, or choose **Play the local copy** to play now and decide later.

---

## Backups

A backup is a whole game in a single file: `.pumc` for a story, `.pumw` for a world. Use them to keep safe copies, to move a game without Cloud Sync, or to give a game to a friend.

*   **Backup/export game** in a game's menu saves a backup to a file or to the cloud. Worlds have their own backup option.
*   **Auto-backup** uploads a full backup of the current game on a timer (**Auto-backup interval**) and when you return to the main menu.
*   **Daily backup** uploads a full backup once a day, and **Daily backup count** sets how many to keep.
*   To bring one back, use **Import stories and worlds** on the main menu: import a file, restore a backup, or browse your cloud files.

Restoring a backup of a game that also uses Cloud Sync replaces the game on this device, but the cloud keeps its own copy, which may come back the next time the game syncs. If you want the backup to become the version everywhere, keep this device's version when asked.

**Upload on mobile data** lets uploads run on a mobile connection. It is off by default.

---

## Tips

*   Use the same Google account, or the same Apple ID, on every device.
*   Let a game finish uploading before switching devices, and open it on the other device to bring in the changes.
*   Keep **Daily backup** on as a safety net: Cloud Sync follows your latest changes, and a backup lets you go back to an earlier day.
*   For a readable copy of your story (PDF or text), see [Sharing your game](sharing-your-game.md) instead.
