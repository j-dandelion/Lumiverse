---
title: Books & where they apply
---

# Books & where they apply

*New to lorebooks? Start with the guide: [Make your first lorebook](index.md).*

A **lorebook** (the app also says **world book**) holds entries. It does nothing until you attach it somewhere.

**Where:** **Lore** tab. The book menu at the top (**Select a book…** when none is open) picks which book you're editing. Next to it: **New Book** (**+**), **Import Book**, **Export Book** and **Pop out**.

## Where you can attach a book

| Attach it to | Where | It's used |
|---|---|---|
| A character | Character editor → **Advanced** → **Attached World Books** → **Add** | In every chat with that character |
| A persona | **Personas** tab → open the persona → the lorebook menu (it says **No lorebook** until you pick one) | Whenever you use that persona |
| One chat | **Lore** tab → **This Chat Only** → **Add** (with the chat open) | Only in that chat |
| Every chat | **Lore** tab → **Always Active** → **Add** | Everywhere, until you remove it |

You can use several books at once, and a character can have more than one book attached.

## Book settings

Click **Book settings** with a book open.

| Setting | What it does |
|---|---|
| **Name**, **Description**, **Folder** | For you, to find and sort the book |
| **Reindex vector search** | Rebuilds the book's vector search after you change vectorized entries. See [Vector search](advanced-features.md#vector-search) |
| **Convert to Vectorized** | Turns on vector activation (finding matches by meaning) for every enabled entry that isn't constant or empty, then reindexes |
| **Diagnose Current Chat** | Checks the book's entries against the open chat |
| **Delete Book** | Deletes the book and its entries |

## Settings for all books

Click **Activation Settings** at the top of the **Lore** tab. These apply to every book.

| Setting | Default | What it does |
|---|---|---|
| **Case-sensitive matching for all entries** | Off | Turns on **Case Sensitive** for every entry. Off means each entry uses its own setting. |
| **Whole-word matching for all entries** | Off | The same for **Match Whole Words**. |
| **Global Scan Depth** | Unlimited | How many recent messages are searched. Used by keys and by vector search. An entry's own **Scan Depth** wins for keys. |
| **Max Recursion Passes** | 3 | How many times entries can bring in other entries. 0 turns it off. See [Recursion](advanced-features.md#recursion). |
| **Max Activated Entries** | Unlimited | The most entries used in one reply. |
| **Max Token Budget** | Unlimited | Roughly how much lore text can go in one reply. |
| **Min Priority Threshold** | 0 | Entries with a lower **Priority** are never used. |

The last three are explained in [Budgets](advanced-features.md#budgets).

## Related

- [Entries](creating-entries.md)
- [Keywords & activation](keywords-and-activation.md)
- [Lorebook import & export](importing-exporting.md)
