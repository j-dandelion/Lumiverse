---
title: Creating Entries
---

# Creating Entries

An **entry** is one note in a lorebook: one place, one person or one rule. It has keywords, and when one of them comes up in the chat, the AI gets the note.

You need a lorebook first. If you don't have one, see [Make a lorebook](index.md#1-make-a-lorebook).

---

## <span class="lv-num">1</span> Open your book

In the **Lore** tab, pick your book in the book menu (it says **Select a book…** when none is open).

## <span class="lv-num">2</span> Add an entry

Click **New Entry**.

![The Lorebook tab with a book open and the New Entry button circled](../assets/guides/world-books/new-entry.webp)

A new entry called **New Entry** appears in the list, already open.

## <span class="lv-num">3</span> Fill it in

Three fields matter most:

- **Comment / Label**: a name for you, like "The Gull's Rest". The AI never sees it.
- **Primary Keys (comma-separated)**: the words that bring this entry in, like `Gull's Rest, tavern`.
- **Content**: the note the AI reads.

![An open entry: the label The Gull's Rest, the keys Gull's Rest and tavern, and a short note about the tavern in Content](../assets/guides/world-books/entry-editor.webp)

Everything saves by itself. Click **Collapse** to close the entry.

!!! success "You're done when"
    The entry shows in the list with its name and the tag **Trigger**. Mention one of its keys in a chat and the AI will know about it.

---

## Write a good entry

Keep each entry to one subject and a few short lines. Every entry the AI reads takes up room, so facts beat prose.

**Too long:**
> The Gull's Rest is a truly charming old tavern, though one that has clearly seen better days. If you were to walk along the harbor wall at dusk, you would first notice…

**Better:**
> The Gull's Rest: a crooked tavern on the harbor wall. Owner: Old Bess, who trades gossip for coin. Sailors meet here before every voyage.

Some more tips:

- Use names and nicknames as keys: `Tobin, harbor master`.
- Lists work well: `Race: Half-elf. Role: Court mage. Secret: Knows the old tunnels.`
- `{{char}}` and `{{user}}` work in Content, just like in a character card.

---

## Always on, or switched off

Some notes should be there in every reply, like the basic rules of your world. Open **Activation** in the entry and set **Activation method** to **Constant**. A constant entry needs no keys.

To stop using an entry without deleting it, untick the box at the left of its row. You can also set **Status** to **Disabled** under **Activation**.

<details markdown>
<summary>The rest of the entry</summary>

An open entry has more sections. Click a section's name to open it.

| Section | What's in it | Read more |
|---|---|---|
| **Organization** | **Folder** and tags, to sort a big book | |
| **Identity & Content** | **Outlet Name** and **Secondary Keys (comma-separated)** besides the fields above | [Advanced features](advanced-features.md#outlets), [Keywords & activation](keywords-and-activation.md#2-make-it-pickier) |
| **Injection** | **Position**, **Depth**, **Role** and **Order**: where the note goes | [Positions & depth](positions-and-depth.md) |
| **Activation** | **Activation method**, **Status**, **Probability**, matching rules and **Scan Depth** | [Keywords & activation](keywords-and-activation.md) |
| **Group**, **Timing**, **Recursion** | Settings for big books | [Advanced features](advanced-features.md) |
| **Metadata** | **UID** and **Automation ID**, used by tools and extensions | |

The **⋮** (**More actions**) button on each row can **Duplicate here**, **Copy to book…**, **Move to book…** or **Delete** the entry.

</details>

## Next

- [Keywords & activation](keywords-and-activation.md): pick good keys and check which entries were used.
