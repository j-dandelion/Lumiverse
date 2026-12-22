---
title: Import & Export
---

# Import & Export

*New to lorebooks? Start with the guide: [Make your first lorebook](index.md).*

Lorebooks are JSON files, so you can share them or bring them in from other apps. Both buttons are next to the book menu at the top of the **Lore** tab.

---

## Import a book

1. In the **Lore** tab, click **Import Book** (the down arrow).
2. Choose **File Upload** and drop in the JSON file, or choose **From URL** and paste a link.
3. A window asks where the book should be used:
    - Under **Current character**, **Attach now** attaches it to the character you're chatting with.
    - Under **Active persona**, **Attach now** uses it whenever that persona is on.
    - Under **Global books**, **Add globally** makes it **Always Active** in every chat.
    - **Skip for now** leaves it unattached.

You can attach it later from the character, the persona or the **Lore** tab. See [Books & where they apply](books.md).

### Books inside character cards

Some character cards come with a lorebook inside. When you import one, Lumiverse imports that lorebook too and attaches it to the character. If it couldn't, an **Embedded Lorebooks** window offers it again: click **Import All**, or **Skip**.

Skipped it? Open the character editor's **Advanced** tab and click **Import Lorebook** under **Embedded Lorebook**.

### From SillyTavern

To bring over many books at once, use **Settings → Migration** with **World Books** ticked. Your SillyTavern books keep their keys and settings. The start script's `--migrate-st` option runs the same tool from the command line (see [Advanced install](../reference/advanced-install.md#migrating-from-sillytavern)).

---

## Export a book

1. Open the book in the **Lore** tab.
2. Click **Export Book** (the up arrow) and pick a format:

| Format | Use it for |
|---|---|
| **Lumiverse (.json)** | Another Lumiverse. Keeps every setting. |
| **Character Book (.json)** | The lorebook format inside character cards. |
| **SillyTavern (.json)** | SillyTavern's World Info. |

Other formats may drop Lumiverse-only settings, like vector search or outlets.

!!! tip "Sharing a character with its lore"
    When you export a character, the books attached to it go inside the card. Whoever imports the card gets the lore too.

!!! tip "Check before you share"
    Remove entries about your own campaign before you share a book with others.

## Related
- [Make your first lorebook](index.md): back to the start of this section.
