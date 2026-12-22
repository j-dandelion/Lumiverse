---
status: guide
title: Tweak presets
---

# Tweak presets

A preset can look like a wall of settings. It's really a list of short pieces of text, read from top to bottom. In this guide you'll learn to read that list, look inside a piece, and change one thing safely.

**Before you start:** pick the preset you want to change in the **Preset** tab. [Try out popular presets](try-new-presets.md) shows how to get new ones.

---

## <span class="lv-num">1</span> Make a copy to play with

Click **⋮** (**More options**) next to the preset list and choose **Duplicate**. The copy has "(Copy)" after its name, keeps your prompt variable picks, and is picked for you.

![The More options menu open next to the preset list, with Duplicate circled](../assets/guides/presets/duplicate-preset.webp)

Now you can change anything, and the original stays as it was.

## <span class="lv-num">2</span> Read the list

Each row is a **block**: one piece of what the AI reads. The AI reads them in this order, top to bottom. Rows can sit inside **categories**, headers you click to open and close.

- **Text blocks** show a colored badge, **System**, **User** or **Assistant**, and the first words of their text. The badge says who the text comes "from" when the AI reads it. Most instructions are **System**.
- **Markers** have a **#** before the name and a **marker** badge. They have no text of their own. Lumiverse fills them in, with the character's description, your persona, the chat so far or your lorebook entries.

The eye button on a row switches the block on or off. A block that's off is left out of what the AI reads, but nothing is deleted.

## <span class="lv-num">3</span> Look inside a block

You opened the **System Prompt** in [Change how the AI writes](index.md). Every text block opens the same way, with the pencil (**Edit**). **Edit Block** has four main fields:

- **Name**: a label for you in the list.
- **Role**: who the text is "from", **System**, **User** or **Assistant**.
- **Position**: where it goes: **Before Chat History**, **After Chat History**, or **Within Chat History**.
- **Content**: the text the AI reads.

Leave **Role** and **Position** as they are at first. Most changes only need **Content**.

The content can hold **macros**: words in double curly brackets that Lumiverse swaps for real text when it builds the prompt.

| You'll see | It becomes |
|---|---|
| `{{char}}` | The character's name |
| `{{user}}` | Your persona's name |
| `{{description}}` | The character's description |
| `{{var::tone}}` | Your pick for a prompt variable, here one called `tone` |

Click **Preview** to see the block with every macro filled in. **Insert Macro** lists all the macros you can use, with a search box.

## <span class="lv-num">4</span> Change one thing

Change one thing at a time, so you can tell what it did:

- Switch a block off with its eye button, or
- Edit a block's **Content** and click **Save**. The back arrow leaves without saving.

These common changes are all a line of text in a **System** block. The **System Prompt** at the top is a good place for them.

| You want | Add a line like |
|---|---|
| Shorter replies | "Keep replies under three paragraphs." |
| Second or third person | "Write in second person, present tense." |
| The AI to stop speaking for your persona | "Never write {{user}}'s words or actions." |
| More dialogue | "Use more dialogue than description." |

If a line doesn't seem to work, put it in a new block placed **After Chat History**, closer to the end of what the AI reads.

**Add your own block:** click **Add Prompt** at the bottom of the list and choose **Blank Prompt**. It appears at the end of the list. Click its pencil, write your text and click **Save**. To move it, drag it by the dots on its left.

![The Add Prompt menu open at the bottom of the block list, with Blank Prompt circled](../assets/guides/presets/add-blank-prompt.webp)

**Undo a change:** switch the block off with its eye button, or edit it back. Your copy is the only preset that changed, so you can also pick the original at the top again.

!!! success "You're done when"
    You can say what a block does, and your next reply shows your change.

    The reply didn't change? Check that your copy is the preset picked at the top, and that the block's eye is on. The next guide shows how to read exactly what the AI got.

---

## Next guide

[Verify the final prompt](../getting-started/check-what-the-ai-sees.md)  
Read the exact text Lumiverse sends, to check that your change made it in.

!!! docs "Want the details?"
    - [How presets work](understanding-presets.md): blocks, markers and settings, with an example.
    - [Prompt blocks](prompt-blocks.md): every setting in **Edit Block**, and every marker.
    - [Macros](../customization/macros.md) and the [Macros reference](macros-reference.md): what each macro does.
    - [Prompt variables](prompt-variables.md): add your own choices to a block.
    - [Execution order](execution-order.md): for preset makers, the order the prompt is built in and when each macro gets its value.
