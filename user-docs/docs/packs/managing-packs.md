---
title: Managing Packs
---

# Managing Packs

*New to packs? Start with the guide: [Get a pack](index.md), or [Make your own pack](make-a-pack.md).*

You can make your own packs, add Lumias, Loom items and tools to them, export them to share, and delete packs you no longer want. All of this happens in the **Create** tab (the **Creator Workshop**). The **Browser** tab is for installing and looking at packs; its pen button opens the Creator Workshop.

To bring in someone else's pack, see [Get a pack](index.md).

---

## The Create tab

![The Create tab with Quick Create cards for Lumia, Loom and Tool, and one pack under My Packs](../assets/guides/packs/creator-workshop.webp)

| Part | What it does |
|---|---|
| **Quick Create** | Pick a pack in the menu, then click **Lumia**, **Loom** or **Tool** to add one to it. |
| **My Packs** | Your own packs. Click one to see its items. **New Pack** adds an empty pack. |
| Pack buttons | Pencil: edit its name and details. Download arrow: **Export** it as a `.json` file. Trash: delete it. |
| **Import** | **Import JSON Pack** brings in a pack file, like the **File Upload** tab in the Browser. |

Only your own packs show under **My Packs**. Downloaded packs stay in the **Browser** tab.

---

## Item fields

**New Pack** under **My Packs** makes a pack called "New Pack" right away; the pencil (**Edit pack details**) renames it and adds an author. Items are added with **Quick Create** or the **Add** buttons inside the pack. These are the fields for each kind.

### Lumia

| Field | What to put |
|---|---|
| **Name** | The Lumia's name. Required. |
| **Avatar URL** | A picture for it (optional). |
| **Author** | Your name (optional). |
| **Gender Identity** | **Feminine**, **Masculine**, **Neutral** or **Any**. Used for pronouns. |
| **Definition** | How it looks and its background. |
| **Personality** | Its main traits. |
| **Behavior** | How it acts and speaks. |

### Loom item

| Field | What to put |
|---|---|
| **Name** | The item's name. Required. |
| **Category** | **Style** (how the story is written), **Utility** (an extra instruction) or **Retrofit** (a change to existing content). |
| **Content** | The instructions themselves. Required. Macros work here. |
| **Author** | Your name (optional). |

### Tool

See [Make your own tool](../council/council-tools.md#make-your-own-tool).

---

## Edit or delete

| What | Where |
|---|---|
| Edit or delete one item | Pencil or trash next to it, in the **Create** tab |
| Edit a pack's name and details | Pencil (**Edit pack details**) in **My Packs**. On a pack's page in the **Browser**, **Edit in Creator Workshop** takes you there. |
| Delete a pack | Trash in **My Packs**, or **Delete pack** on its page in the **Browser** |

Deleting asks you first, and can't be undone.

Want to change a pack you downloaded? Open it in the **Browser** and click **Make editable**. It moves to **My Packs**, with its items and your picks kept as they are.

<details markdown>
<summary>Repair Old Lumiverse Gender Mapping</summary>

Packs with Lumias show a circular-arrow button, **Repair Old Lumiverse Gender Mapping**, on their page in the **Browser**. It fixes the **Gender Identity** of packs made with an old version of Lumiverse, which numbered the options differently. Only use it if the pronouns of a pack's Lumias come out wrong.

</details>

<details markdown>
<summary>Use Loom items in your preset (macros)</summary>

Loom items you pick in the **Compose** tab reach the AI through these macros:

| Macro | Gives you |
|---|---|
| `{{loomStyle}}` | The narrative styles you picked |
| `{{loomUtils}}` | The utilities you picked |
| `{{loomRetrofits}}` | The retrofits you picked |

The default preset already has a **Loom Utilities** block with all three. Lumia picks have their own macros, like `{{lumiaDef}}` for the picked definitions and `{{randomLumia}}` for a random one from your packs.

</details>

## Related
- [Council](../council/index.md): use your Lumias as advisors.
- [Council tools](../council/council-tools.md): what tools do.
