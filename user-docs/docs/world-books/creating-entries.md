---
title: Entries
---

# Entries

*New to lorebooks? Start with the guide: [Make your first lorebook](index.md).*

An **entry** is one note in a lorebook: one place, one person or one rule. It has **keys**, the words that bring it in, and **content**, the note the AI reads.

**Where:** **Lore** tab → pick a book → click an entry to open it, or **New Entry** to add one. Everything saves by itself.

## The three fields that matter

| Field | What it does |
|---|---|
| **Comment / Label** | A name for you. The AI never sees it. |
| **Primary Keys (comma-separated)** | The words that bring the entry in. Any one of them is enough. Capitals don't matter by default. |
| **Content** | The note the AI reads. `{{char}}` and `{{user}}` work here. |

## The other sections

Click a section's name in an open entry to open it. You can leave them alone until you need them.

| Section | What's in it | Read more |
|---|---|---|
| **Organization** | **Folder** and tags, to sort a big book | |
| **Identity & Content** | **Outlet Name** and **Secondary Keys** besides the fields above | [Keywords & activation](keywords-and-activation.md) |
| **Injection** | **Position**, **Depth**, **Role**, **Order**: where the note goes | [Positions & depth](positions-and-depth.md) |
| **Activation** | **Activation method**, **Status**, **Probability**, matching rules | [Keywords & activation](keywords-and-activation.md) |
| **Group**, **Timing**, **Recursion** | Settings for big books | [Advanced Features](advanced-features.md) |
| **Metadata** | **UID** and **Automation ID**, for tools and extensions | |

## On, off, or always on

| You want | Do this |
|---|---|
| Turn an entry off but keep it | Untick the box at the left of its row, or set **Status** to **Disabled** |
| Use it in every reply | **Activation** → **Activation method** → **Constant**. It needs no keys. |

## Row actions

The **⋮** (**More actions**) button on each row can **Duplicate here**, **Copy to book…**, **Move to book…** or **Delete** the entry.

## Writing a good entry

Every entry the AI reads takes up room, so keep each one to one subject and a few short lines. Facts beat prose.

- **Too long:** *The Gull's Rest is a truly charming old tavern, though one that has clearly seen better days…*
- **Better:** *The Gull's Rest: a crooked tavern on the harbor wall. Owner: Old Bess, who trades gossip for coin.*
- Use names and nicknames as keys: `Tobin, harbor master`.

<details markdown>
<summary>Example: a character entry as short labeled lines</summary>

```text
[Tobin]
Role: harbor master
Personality: gruff but fair, hates paperwork
Secret: owes money to the smugglers
Relationship to {{user}}: wary, but owes them a favor
```

Short labeled lines like these are easy for the AI to read. Macros such as `{{char}}` and `{{user}}` work in entries too.

</details>

## Related

- [Keywords & activation](keywords-and-activation.md)
- [Positions & depth](positions-and-depth.md)
- [Books & where they apply](books.md)
