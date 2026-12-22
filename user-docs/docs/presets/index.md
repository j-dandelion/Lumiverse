---
status: guide
title: Change how the AI writes
---

# Change how the AI writes

Every time you send a message, Lumiverse sends the AI more than just the chat. It adds instructions, the character's description, your persona and more. Two tabs control this:

| Tab | Icon | What it controls |
|-----|------|------------------|
| **Preset** | Branching arrow | **What** the AI is told: its instructions and writing style. The panel's header says **Loom**, Lumiverse's name for its preset format. |
| **Reason** | Magic wand | **How much it thinks** before answering |

In this guide you'll switch to a different preset and choose how much the AI thinks. You don't have to: the built-in **Default** preset works with every model. Come here when you want the AI to write differently.

---

## <span class="lv-num">1</span> Look at your preset

Open the **Preset** tab. The preset in use is picked in the list at the top. **Default** is already on.

A preset is a saved set of instructions, made of **blocks**: small pieces of text, in order. Some are instructions, like "Write in third person, past tense." Others are placeholders Lumiverse fills in, like the character's description or the chat so far. You can switch blocks on and off, and drag them into a new order. [Tweak presets](tweak-presets.md) shows how to change them yourself.

![The Preset tab with the Default preset selected and its blocks listed, one category opened](../assets/guides/presets/preset-tab.webp)

## <span class="lv-num">2</span> Try a different preset

People share presets tuned for different models and styles. The easiest way to get one is to send it straight from Illarin, which [Try out popular presets](try-new-presets.md) walks through. To add a preset file by hand:

1. Download a preset file.
2. In the **Preset** tab, click **⋮** (More options) next to the preset list.
3. Choose **Import Loom JSON** for a Lumiverse preset, or **Import Legacy Preset** for a SillyTavern one.
4. Pick the new preset in the list at the top.

Presets also come in content packs from the **Pack Browser**.

## <span class="lv-num">3</span> Choose how much the AI thinks

Some newer models, like Claude, Gemini, the OpenAI reasoning models and DeepSeek, can "think" before they answer. It often gives smarter replies, but costs more and takes longer.

1. Open the **Reason** tab.
2. Turn on **API Reasoning**.
3. Pick a **Reasoning Effort**. **Auto** lets the model decide.

![The Reasoning panel with its default settings: DeepSeek-style think tags, Auto-parse thoughts on and API Reasoning off](../assets/guides/presets/reason-tab.webp)

Not sure? Leave it off. Turn it on if replies feel shallow or forget details.

## <span class="lv-num">4</span> Try it

If a chat is already open, send a message, or get a new version of the last reply with the right arrow, and compare. If you haven't started one yet, that comes a few guides from now, and the replies will follow these settings.

!!! success "You're done when"
    The preset you want is picked in the **Preset** tab, and thinking is set the way you want in the **Reason** tab.

    Thinking text showing up inside replies? In the **Reason** tab, click the **DeepSeek**, **Claude** or **o1** button above **Prefix** to match your model's format. To go back, pick **Default** in the **Preset** tab.

---

## Next guide

[Add your first character](../characters/index.md)  
Your AI is ready. The next one, in the **Characters** tab, brings in a character for it to play.

!!! docs "Want the details?"
    - [How presets work](understanding-presets.md): blocks, placeholders and settings, with an example.
    - [Reasoning](reasoning.md): every setting on the Reason tab.
    - [Prompt blocks](prompt-blocks.md) and [Sampler settings](sampler-settings.md): edit blocks, and tune reply length and randomness.
    - [Preset profiles](preset-profiles.md): switch presets by themselves for a character, persona or chat.
    - [Context filters](context-filters.md): tidy older messages before the AI reads them, to save space.
