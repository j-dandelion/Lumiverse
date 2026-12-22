---
title: Advanced Features
---

# Advanced Features

*New to lorebooks? Start with the guide: [Make your first lorebook](index.md).*

These settings help once a lorebook gets big. You don't need any of them for a small book. Each one lives in a section of the open entry, or in **Activation Settings** at the top of the **Lore** tab.

In this page, a **turn** means one reply from the AI.

---

## Timing

In the entry's **Timing** section:

| Setting | What it does | Example |
|---|---|---|
| **Sticky** | Keeps the entry in for this many more turns after its keys stop coming up. | A storm entry with **Sticky** 3 lasts a few replies after people stop saying "storm". |
| **Cooldown** | Once the entry drops out (its keys stop coming up, and any **Sticky** turns are over), it can't come back for this many turns. | An ambush entry with **Cooldown** 10 won't repeat for a while. |
| **Delay** | The keys have to come up in this many turns in a row before the entry is used. | `suspicious` with **Delay** 3 only kicks in once suspicion is a running theme. |
| **Priority** | Higher wins when a budget runs out, and goes first. Default 10. | See [Budgets](#budgets). |

Each chat keeps its own sticky, cooldown and delay counts.

---

## Groups

Give several entries the same **Group Name** (in the **Group** section) and only one of them is used at a time.

- If several match, one is picked at random. A higher **Weight** makes an entry more likely.
- Tick **Group Override** on an entry to make it win whenever it matches. If several override entries match, the one with the highest **Priority** wins.

For example, a "Weather" group with "Sunny" (**Weight** 50), "Rain" (30) and "Thunderstorm" (20) picks one kind of weather when the weather comes up.

---

## Recursion

An activated entry's content is searched for other entries' keys too. If the "Harbor Guild" entry mentions "Tobin", Tobin's entry comes in as well. This is **recursion**.

In the entry's **Recursion** section:

- **Prevent Recursion**: this entry's content doesn't bring in other entries.
- **Exclude Recursion**: other entries can't bring this one in. Only the chat can.
- **Delay Until Recursion**: only other entries can bring this one in, never the chat by itself.

**Max Recursion Passes** in **Activation Settings** (default 3) limits how many rounds this goes on. Set it to 0 to turn recursion off. Vectorized entries don't take part in recursion.

---

## Budgets

Lore takes up room the AI could use for the chat. In **Activation Settings**:

- **Max Activated Entries**: the most entries used in one turn. Constant entries always stay.
- **Max Token Budget**: roughly how much lore text can go in one turn. Entries are added in **Priority** order until it's full.
- **Min Priority Threshold**: entries below this **Priority** are never used. Constant entries are exempt.

0 means no limit for all three.

To see how big a book is, open it and click **Token counts** above the entry list.

<details markdown>
<summary>Advanced: the order entries are cut in</summary>

1. Constant entries always go in first and are never cut.
2. The other entries are lined up by **Priority** (higher first), with **Order** breaking ties.
3. **Max Activated Entries** keeps the top of that line.
4. **Max Token Budget** then adds entries in that order until the budget is full. An entry that doesn't fit is skipped, and smaller ones after it can still get in.

The token count is an estimate: about 4 characters of text per token.

</details>

---

## Vector search

A vectorized entry is found by meaning, not exact words. An entry about a storm can come in when someone says "the sky went black and the wind howled".

1. Set up embeddings first, and turn on **Vectorize world book entries**. See [Embeddings](../settings/embeddings.md).
2. In the entry's **Activation** section, set **Activation method** to **Vectorized**.
3. Open **Book settings** and click **Reindex vector search**.

**Book settings** also has **Convert to Vectorized**, which switches every eligible entry in the book at once, and **Diagnose Current Chat**, which explains why a vectorized entry did or didn't come in. Each vectorized entry shows its state: **Indexed**, **Pending**, **Error** or **Not enabled**.

---

## Outlets

Type a name in an entry's **Outlet Name**, like `harbor`. When the entry is activated, its content is also available through the `{{outlet::harbor}}` macro, which you can put in a preset block or another prompt field.

To show the entry only there, set its **Position** to **Outlet Only**. See [Positions & depth](positions-and-depth.md).

## Related
- [Import & export](importing-exporting.md): share books, or bring them in from other apps.
