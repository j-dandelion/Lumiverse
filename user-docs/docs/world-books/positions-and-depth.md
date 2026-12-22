---
title: Positions & Depth
---

# Positions & Depth

*New to lorebooks? Start with the guide: [Make your first lorebook](index.md).*

When an entry is activated, its note has to go somewhere in what the AI reads. The **Injection** section of each entry decides where. The default, **Before Main**, suits most entries, so you only need this page if you want to fine-tune.

---

## Position

Open an entry, then **Injection**, and pick a **Position**:

| Position | Where the note goes |
|---|---|
| **Before Main** (the default) | Where your preset has its **World Info (Before)** block. If the preset has none, just before the chat messages. |
| **After Main** | Where your preset has its **World Info (After)** block. If the preset has none, just after the chat messages. |
| **Before AN** / **After AN** | At the start of the chat messages. These two come from lorebooks made in other apps. |
| **At Depth** | Inside the chat messages, a set number of messages from the end. See [Depth](#depth). |
| **At Marker** | Next to a preset block you pick in **Marker Target**, or, with **None**, wherever the `{{wi_marker}}` macro is used. |
| **Outlet Only** | Nowhere by itself. It shows only where `{{outlet::name}}` is used. See [Outlets](advanced-features.md#outlets). |

!!! tip "The closer to the end, the stronger"
    The AI pays most attention to what it read last. Put background facts early, and things that matter right now near the end.

---

## Depth

With **At Depth**, a **Depth** box appears. It counts messages back from the end of what the AI reads:

| Depth | Where the note goes |
|---|---|
| **0** | At the very end, right before the reply |
| **1** | Just before the latest message |
| **4** (the default) | Before the four latest messages |

Use a low depth (0 to 2) for things that must shape the very next reply, like "the ship is sinking". Use a higher one for background the AI should keep in mind without fixating on it.

---

## Role

**Role** sends the note as a **System**, **User** or **Assistant** message. **System** (the default) suits almost every entry.

## Order and Priority

When several entries end up in the same place, **Priority** decides first: higher goes first. **Order** breaks ties: lower goes first. New entries start at **Priority** 10 and **Order** 100.

**Priority** is in the entry's **Timing** section. It also decides which entries are kept when a budget runs out (see [Budgets](advanced-features.md#budgets)).

## Related
- [Advanced features](advanced-features.md): timing, groups, budgets and vector search.
