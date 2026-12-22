---
status: guide
title: Back up your Lumiverse
---

# Back up your Lumiverse

A backup saves everything in your Lumiverse account into one `.lvbak` file: characters, chats, personas, lorebooks, presets, settings and pictures. Keep it somewhere safe, or use it to move to a new computer or server. This guide makes a backup, then shows how to restore it.

---

## <span class="lv-num">1</span> Download a backup

1. Open **Settings → Data**.
2. In the **Export your data** card, click **Download archive**.

![The Export your data card in Settings, Data, with the Download archive button circled](../assets/guides/data-portability/backup-download.webp)

Your browser saves a file named like `lumiverse-yourname-2026-01-31-120000.lvbak`. Keep it somewhere other than the computer Lumiverse runs on, like a cloud drive or a USB stick.

Your API keys are left out by default, so you'd paste them in again after a restore. That keeps the file safe to store.

## <span class="lv-num">2</span> Restore it

On the Lumiverse you want to restore into (a new install, or the same one):

1. Sign in and open **Settings → Data**.
2. In the **Import an archive** card, pick your `.lvbak` file.
3. Click **Upload & import**. Keep the tab open until the summary shows.

![The Import an archive card, with a file picker and the Upload & import button circled](../assets/guides/data-portability/backup-import.webp)

Importing only adds things. Nothing already in that account is changed or removed.

!!! success "You're done when"
    The import says **Import complete** and shows a summary of what came in. Your characters and chats are in the new Lumiverse.

    Then add your API keys again in the **Connect** tab: open each connection with the pencil (**Edit**) and paste the key.

---

## Next guide

[Move over from SillyTavern](from-sillytavern.md)  
Only if you used SillyTavern before. Bring your characters, lorebooks and chats across in one go.

!!! docs "Want the details?"
    - [Exporting your data](exporting.md): what an archive holds, what's left out, and the export options.
    - [Importing an archive](importing.md): how conflicts are handled and what happens during an import.
    - [API keys & tickets](api-keys-and-tickets.md): bring your API keys along, safely.
