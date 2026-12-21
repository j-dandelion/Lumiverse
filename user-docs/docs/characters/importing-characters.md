---
title: Importing characters
---

# Importing characters

Thousands of characters are shared online as **character cards**. Importing one is the quickest way to start chatting.

---

## <span class="lv-num">1</span> Find a character card

Character cards come as files, usually a `.png` picture with the character hidden inside it. Sites like [Chub](https://chub.ai) host many of them. Download the card, or copy the link to its page.

## <span class="lv-num">2</span> Import it

Open the **Chars** tab (the two-people icon) and click the **+** button (**Add character**) next to the search box.

=== "From a file"

    1. Choose **Import File**.
    2. Pick the card file. You can pick several at once; Lumiverse then shows a **Bulk Import** window, where you click **Start Import**.

    You can also drag card files straight onto the **Chars** panel.

=== "From a link"

    1. Choose **Import URLs**.
    2. Paste the link to the character's page. To import several, put one link on each line.
    3. Click **Import**.

    Links from Chub (chub.ai and characterhub.org), JanitorAI, and direct links to a `.png`, `.json` or `.charx` file all work.

![The Add character menu open in the Characters panel, with the + button circled, showing Create New, New Folder, Import File, Import TagLibrary JSON and Import URLs](../assets/guides/characters/add-character-menu.webp)

!!! success "You're done when"
    The character appears in your list. Click it to [start a chat](../chatting/starting-a-chat.md).

---

## What gets imported

Along with the character itself, a card can carry extras. Lumiverse imports them automatically and tells you what it found:

- **A lorebook**: background facts that come up when they're mentioned in chat. It's saved as its own [lorebook](../world-books/index.md) and linked to the character.
- **Expressions**: pictures of the character showing different moods. When importing from a link, tick **Import expression pack when available** to fetch them (about 20 MB per character).
- **Alternate descriptions and avatars**: different versions of the character to switch between.

<details markdown>
<summary>Supported file types</summary>

| Type | Extension | What it is |
|------|-----------|------------|
| **PNG card** | `.png` | A picture with the character data hidden inside. The picture becomes the avatar. |
| **JPG card** | `.jpg` | The same idea, as a JPG |
| **JSON card** | `.json` | Just the character data |
| **CHARX bundle** | `.charx` | A zip with the card, avatar, expressions and other extras |

Character card versions 1, 2 and 3 are all detected automatically. A CHARX bundle can be up to 2 GiB.

</details>

## Update a character you already have

When you import one card file and it matches a character you already have (by file name or name), Lumiverse asks what to do. Pick the character to update, or click **Import as New** to make a separate copy.

You then see what's different and choose what to take: greetings, tags, the avatar, lorebooks and so on. Anything you don't pick stays as it is. **Greeting Names** decides whether your own greeting names are kept.

To do the same for a character directly, click **Update from card** in its editor.

## Save a card's web images locally

Some cards show pictures hosted on other websites. In the character editor's **Gallery** tab, click **Import All** under **Embedded Images** to save them into the character's gallery, so they keep working if the website goes away. Pictures that can't be downloaded keep their old links, and you can try again later.

<details markdown>
<summary>Importing lots of characters at once</summary>

Pick up to 500 files at once with **Import File**. A progress window shows each import, then a summary of what worked, what was skipped and what failed.

Turn on **Skip characters that already exist (by name)** to avoid making copies of characters you already have.

</details>

## Coming from SillyTavern?

Lumiverse can import all your SillyTavern characters, chats, lorebooks and personas in one go. See [Migrating from SillyTavern](../reference/advanced-install.md#migrating-from-sillytavern).
