---
title: Keywords & Activation
---

# Keywords & Activation

*New to lorebooks? Start with the guide: [Make your first lorebook](index.md).*

Before each reply, Lumiverse reads the recent chat messages and looks for each entry's keys. When it finds one, the entry is **activated**: its note goes to the AI with that reply.

**Where:** open an entry in the **Lore** tab: its keys are in **Identity & Content**, the rest in **Activation**.

---

## Primary keys

Put the words people will actually say in **Primary Keys (comma-separated)**: names, nicknames and short phrases.

```
Tobin, harbor master
```

Any one of them is enough. By default, keys ignore capitals, so `tobin` finds "Tobin".

!!! tip "Short words can match too much"
    A key like `fire` also matches inside "campfire". Tick **Match Whole Words** under **Activation** to stop that.

## Secondary keys and Selective Logic

Sometimes a name alone is too broad. Say Harbor Master Tobin's entry is about his dock ledger. It should only come in when Tobin **and** the ledger come up.

1. Open the entry and add words to **Secondary Keys (comma-separated)**, like `ledger, debt, favor`.
2. Open **Activation** and tick **Selective**.
3. Pick a **Selective Logic**.

![The Activation section of an entry, with Selective ticked and Selective Logic set to OR Any Key](../assets/guides/world-books/entry-activation.webp)

A primary key always has to match. **Selective Logic** decides what the secondary keys must do:

| Selective Logic | The entry is used when |
|---|---|
| **AND All Keys** (the default) | every secondary key also comes up |
| **OR Any Key** | at least one secondary key also comes up |
| **NOT None** | none of the secondary keys come up |
| **NOT All** | not every secondary key comes up |

**NOT None** is handy for keeping two versions apart. For example, `Aria` with the secondary keys `childhood, young` keeps "grown-up Aria" out of scenes about her childhood.

## Check which entries were used

After a reply, open the **WI** tab (World Info). It lists every entry that was activated for that reply, grouped by where its book is attached.

![The World Info tab showing 2 entries activated: Harbor rules and The Gull's Rest, both from Stormwatch Harbor](../assets/guides/world-books/world-info-tab.webp)

If an entry is missing, check that its book is attached where you're chatting (see [Books & where they apply](books.md)), and that the key is spelled the way people write it.

To see where the entry landed in the prompt, use **Dry Run** or **Prompt Breakdown**. See [Verifying the final prompt](../getting-started/check-what-the-ai-sees.md).

---

## Other activation settings

These are in each entry's **Activation** section.

- **Activation method**: **Key match** (the default) uses the keys. **Constant** is always used. **Vectorized** finds the entry by meaning instead of exact words (see [Vector search](advanced-features.md#vector-search)).
- **Probability**: with **Use chance**, the number below it is the chance (0 to 100) that a matched entry is used. New entries start at 100, so they're always used. Lower it for things that should only happen now and then, like a random encounter.
- **Scan Depth**: how many recent messages to look through for this entry. Leave it empty to use the book-wide **Global Scan Depth**.
- **Case Sensitive**: `Rose` no longer matches "rose".
- **Use Regex**: treat each key as a regular expression, for advanced patterns.

Settings that apply to every book, like **Global Scan Depth**, are in [Books & where they apply](books.md#settings-for-all-books).

<details markdown>
<summary>Hide text from keyword matching</summary>

Some messages carry text the AI should still see but that shouldn't bring in lore, like a status block that lists characters who are off-scene. Wrap that text in exclusion markup. Keys and vector search skip it, but it stays in the chat and in what the AI reads.

| Form | Example |
|---|---|
| Tag | `<wi-exclude>Off-scene: Mira, Captain Holt</wi-exclude>` |
| Markers | `!--WI_EXCLUDE_START--!` … `!--WI_EXCLUDE_END--!` |
| Attribute on any HTML element | `<div class="tracker" wi-exclude>…</div>` |

- The attribute form skips the whole element, including everything inside it.
- Each message is handled on its own. A block that isn't closed runs to the end of that message.
- Tag and attribute names ignore capitals. The markers must be written exactly as shown.
- Words on either side of a skipped part never join into a new match.
- Entry content and recursion aren't affected.

To get the AI to use it, ask in your preset or character instructions for status blocks to be wrapped in `<div wi-exclude>`. The markers show as plain text in the chat; a display [regex script](../customization/regex-scripts.md) can hide them.

</details>

<details markdown>
<summary>The order things are checked in</summary>

Before each reply:

1. Lumiverse collects the recent messages (up to the scan depth).
2. For each enabled entry with keys, it checks the primary keys, then the secondary keys if **Selective** is on.
3. It checks **Delay**, then **Probability**. Entries in **Cooldown** are skipped.
4. **Constant** entries are always added, and entries still in their **Sticky** turns stay.
5. Activated entries' content is scanned again for other entries' keys ([recursion](advanced-features.md#recursion)).
6. In each group, one entry wins ([groups](advanced-features.md#groups)).
7. Entries are sorted by **Priority**, and the budgets are applied.
8. Each entry goes to its **Position** ([Positions & depth](positions-and-depth.md)).

When vector search is on, it uses the same **Global Scan Depth** window of messages.

</details>

## Related

- [Entries](creating-entries.md)
- [Positions & depth](positions-and-depth.md): where activated entries go.
- [Advanced Features](advanced-features.md): timing, groups, budgets and vector search.
