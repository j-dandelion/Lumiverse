---
status: guide
title: Tweaking presets
---

# Tweaking presets

A preset can look like a wall of settings. It's really a list of short pieces of text, read from top to bottom. In this guide you'll learn to read that list, look inside a piece, and change one thing safely.

**Before you start:** pick the preset you want to change in the **Preset** tab. [Trying out new presets](try-new-presets.md) shows how to get new ones.

---

## <span class="lv-num">1</span> Make a copy to play with

Click **⋮** (**More options**) next to the preset list and choose **Duplicate**. The copy has "(Copy)" after its name, keeps your prompt variable picks, and is picked for you.

Now you can change anything, and the original stays as it was.

## <span class="lv-num">2</span> Read the list

Each row is a **block**: one piece of what the AI reads. The AI reads them in this order, top to bottom. Rows can sit inside **categories**, headers you click to open and close.

- **Text blocks** show a colored badge, **System**, **User** or **Assistant**, and the first words of their text. The badge says who the text comes "from" when the AI reads it. Most instructions are **System**.
- **Markers** have a **#** before the name and a **marker** badge. They have no text of their own. Lumiverse fills them in, with the character's description, your persona, the chat so far or your lorebook entries.

The eye button on a row switches the block on or off. A block that's off is left out of what the AI reads, but nothing is deleted.

## <span class="lv-num">3</span> Look inside a block

Click the pencil (**Edit**) on a text block. **Edit Block** opens, with its **Name**, **Role**, **Position** and **Content**.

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
- Edit a block's **Content**, for example "Keep replies under three paragraphs", and click **Save**.

Click **Back to list** to return to the blocks.

!!! success "You're done when"
    You can say what a block does, and your next reply shows your change.

    The reply didn't change? Check that your copy is the preset picked at the top, and that the block's eye is on. The next guide shows how to read exactly what the AI got.

---

## Next guide

[Verifying the final prompt](../getting-started/check-what-the-ai-sees.md)  
Read the exact text Lumiverse sends, to check that your change made it in.

!!! docs "Want the details?"
    - [How presets work](understanding-presets.md): blocks, markers and settings, with an example.
    - [Prompt blocks](prompt-blocks.md): every setting in **Edit Block**, and every marker.
    - [Macros](../customization/macros.md) and the [Macros reference](macros-reference.md): what each macro does.
    - [Prompt variables](prompt-variables.md): add your own choices to a block.
    - [Execution order](execution-order.md): for preset makers, the order the prompt is built in and when each macro gets its value.
