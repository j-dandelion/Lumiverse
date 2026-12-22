---
status: guide
title: Pack Browser
---

# Pack Browser

A **pack** is a bundle of extras made by the community or by you. It can hold three kinds of things:

| Inside a pack | What it is | Where you use it |
|---|---|---|
| **Lumia characters** | Short characters with a look, a personality and a way of acting | As [Council](../council/index.md) members, or picked under **Lumia Selection** in the **Council** tab |
| **Loom items** | Pieces of writing instructions: a **Style**, a **Utility** or a **Retrofit** | Picked in the **Compose** tab under **Loom Content** |
| **Loom tools** | Extra [Council tools](../council/council-tools.md) | Given to Council members |

The **Browser** tab in the drawer lists the packs you have. A new account has none.

---

## <span class="lv-num">1</span> Open the Pack Browser

Open the drawer and click the **Browser** tab. Use **All**, **Custom** (packs you made) and **Downloaded** to filter the list, or type in the search box.

## <span class="lv-num">2</span> Import a pack

Click **Import pack** (the upload arrow next to the search box).

![The Pack Browser tab, with the Import pack button circled](../assets/guides/packs/pack-browser-import.webp)

The **Import Pack** window has three ways in:

![The Import Pack window on the File Upload tab, with the From URL and Lucid Cards tabs next to it](../assets/guides/packs/import-pack.webp)

- **File Upload**: drop a pack's `.json` file in the box, or click it to pick the file.
- **From URL**: paste a link to a pack's `.json` file under **Pack URL**, then click **Import**.
- **Lucid Cards**: browse the online catalog at lucid.cards. Pick a group (**Utilities**, **Retrofits**, **Narratives**, **Tools** or **Lumia DLCs**), tick the packs you want, and click **Import Pack**.

!!! note "Lucid Cards needs the internet"
    The **Lucid Cards** tab loads from lucid.cards each time you open it. If your Lumiverse can't reach that site, it shows an error with a **Retry** button. **File Upload** and **From URL** still work.

## <span class="lv-num">3</span> Look inside

Click a pack to open it. It lists its **Lumia Characters**, **Loom Items** and **Loom Tools**. Click the eye button next to a Lumia to preview its text. Click **Back** to go back to the list.

![A pack opened in the Pack Browser, showing two Lumia characters, one Loom item and no tools](../assets/guides/packs/pack-detail.webp)

!!! success "You're done when"
    The pack shows in the **Browser** list, and its Lumias show when you click **Add Member** in **Council → Setup**.

---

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

## Learn more

- [Managing packs](managing-packs.md): make your own pack, edit it, export it and delete packs.

## Next

- [Council](../council/index.md): put your Lumias to work as advisors.
