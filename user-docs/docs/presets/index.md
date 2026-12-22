---
status: guide
title: Presets & Reasoning
---

# Presets & Reasoning

Every time you send a message, Lumiverse sends the AI more than just the chat. It adds instructions, the character's description, your persona and more. Two tabs control this:

| Tab | Icon | What it controls |
|-----|------|------------------|
| **Preset** | Branching arrow | **What** the AI is told: its instructions and writing style. The panel's header says **Loom**, Lumiverse's name for its preset format. |
| **Reason** | Magic wand | **How much it thinks** before answering. See [Reasoning](reasoning.md). |

!!! tip "You don't need to change anything to start"
    Lumiverse comes with a preset called **Default** that's already turned on. It works with every model. Come back here when you want to change how the AI writes.

---

## What is a preset?

A preset is a saved set of instructions for the AI, plus a few settings like how long replies can be. Think of it as a recipe: the same model can write very differently with a different preset.

A preset is made of **blocks**: small pieces of text, in order. Some you write yourself, like "Write in third person, past tense." Others are placeholders that Lumiverse fills in, like the character's description or the chat so far. You can switch blocks on and off, and drag them into a new order.

![The Preset tab with the Default preset selected and its blocks listed, one category opened](../assets/guides/presets/preset-tab.webp)

[Understanding presets](understanding-presets.md) explains this with an example. To read the text your blocks turn into, see [Check what the AI sees](../getting-started/check-what-the-ai-sees.md).

## Try a different preset

People share presets tuned for different models and styles.

- To use one you downloaded, open the **Preset** tab and click **⋮** (More options) next to the preset list. Choose **Import Loom JSON** for a Lumiverse preset, or **Import Legacy Preset** for a SillyTavern one.
- The [Pack Browser](../packs/index.md) can install presets from content packs.
- To switch, pick a preset from the list at the top of the **Preset** tab.

---

## All preset guides

| Guide | What it covers |
|-------|-------------------|
| [Understanding Presets](understanding-presets.md) | The big picture of how presets work |
| [Prompt Blocks](prompt-blocks.md) | Adding, ordering, and configuring blocks |
| [Sampler Settings](sampler-settings.md) | Temperature, top-p, penalties, and more |
| [Prompt Variables](prompt-variables.md) | Create custom user-facing settings in your presets |
| [Preset Profiles](preset-profiles.md) | Per-character and per-chat block state snapshots |
| [Macros Reference](macros-reference.md) | Complete list of the built-in macros |
| [Execution Order](execution-order.md) | When and how macros are evaluated — critical for ST migrants |
| [Context Filters](context-filters.md) | Strip HTML, details, and loom tags from older messages |
| [Sovereign Hand](sovereign-hand.md) | Co-pilot mode — direct the scene instead of playing a character |
