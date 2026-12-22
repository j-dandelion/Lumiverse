---
title: Importing & updating cards
---

# Importing & updating cards

*New to characters? Start with the guide: [Add your first character](index.md).*

A **character card** is a file that holds a character. Lumiverse uses the same card format as SillyTavern, Chub and other apps, so cards from elsewhere import as they are, and cards you make here can be shared.

**Where:** **Chars** tab → **+** (**Add character**) → **Import File** or **Import URLs**. You can also drag card files onto the **Chars** panel.

## Import options

| Option | What it does |
|---|---|
| **Import File** | Pick one or more card files. Several at once open a **Bulk Import** window: click **Start Import**. |
| **Import URLs** | Paste links to character pages, one per line, then click **Import**. Chub (chub.ai and characterhub.org), JanitorAI and direct links to a `.png`, `.json` or `.charx` file work. |
| **Import expression pack when available** | With **Import URLs**: also fetch the character's mood pictures (about 20 MB per character). |
| **Skip characters that already exist (by name)** | In bulk imports: don't make copies of characters you already have. |

You can import up to 500 files at once. A progress window shows each one, then a summary of what worked, what was skipped and what failed.

## File types

| Type | Extension | What it is |
|------|-----------|------------|
| **PNG card** | `.png` | A picture with the character data hidden inside. The picture becomes the avatar. |
| **JPG card** | `.jpg` | The same idea, as a JPG |
| **JSON card** | `.json` | Just the character data |
| **CHARX bundle** | `.charx` | A zip with the card, avatar, expressions and other extras. Up to 2 GiB, with up to 50 MiB for each file inside and 32 MiB for the card data. |

Character card versions 1, 2 and 3 are detected automatically.

## What a card can bring along

Lumiverse imports these automatically and tells you what it found:

- **A lorebook**: background facts that come up when they're mentioned. It's saved as its own [lorebook](../world-books/books.md) and attached to the character.
- **Expressions**: pictures of the character in different moods. See [Expressions](expressions.md).
- **Alternate descriptions and avatars**: other versions of the character to switch between. See [Alternate fields & avatars](alternate-fields.md).

## Update a character you already have

When you import one card file that matches a character you already have (by file name or name), Lumiverse asks what to do. Pick the character to update, or click **Import as New** to make a separate copy.

You then see what's different and choose what to take: greetings, tags, the avatar, lorebooks and so on. Anything you don't pick stays as it is. **Greeting Names** decides whether your own greeting names are kept.

To do the same for one character directly, click **Update from card** in its [editor](character-editor.md#editor-buttons).

## Save a card's web pictures

Some cards show pictures hosted on other websites. In the character editor's **Gallery** tab, click **Import All** under **Embedded Images** to save them into the character's gallery, so they keep working if the website goes away. Pictures that can't be downloaded keep their old links, and you can try again later.

## Coming from SillyTavern?

Lumiverse can import all your SillyTavern characters, chats, lorebooks and personas in one go. The guide [Move over from SillyTavern](../data-portability/from-sillytavern.md) walks through it.

## Related

- [Character editor](character-editor.md)
- [Expressions](expressions.md)
- [Alternate fields & avatars](alternate-fields.md)
