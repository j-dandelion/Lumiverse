---
title: How presets work
---

# How presets work

*Want to learn by doing? Follow the guide: [Tweaking presets](tweak-presets.md).*

When you send a message, Lumiverse doesn't just pass your words to the AI. It builds a full **prompt**: a set of instructions, the character, your persona, the story so far, and your new message. Your preset decides what goes into that prompt and in what order.

---

## A preset is a stack of blocks

Picture the prompt as a stack of cards, read top to bottom. Each card is a **block**:

| Block | What it adds |
|-------|--------------|
| **System Prompt** | The main instructions, like "You are a creative writing partner." |
| **Character Description**, **Personality**, **Scenario** | Filled in from the character you're chatting with |
| **User Persona** | Filled in from your [persona](../personas/index.md) |
| **Chat History** | The conversation so far |
| Your own blocks | Anything else you want the AI to follow, like "Keep replies under 300 words." |

These are some of the blocks in the built-in **Default** preset. In the **Preset** tab you can:

- **Switch a block off** to leave it out without deleting it.
- **Drag blocks** to change their order.
- **Edit a block** to change its text.
- **Add a block** with **Add Prompt**.

![The Edit Block view for the Scenario block, showing its name, role, position and text](../assets/guides/presets/edit-block.webp)

## Placeholders fill themselves in

Blocks can contain **macros**: words in double curly brackets that Lumiverse swaps for real content. The two you'll see most:

- `{{char}}` becomes the character's name.
- `{{user}}` becomes your persona's name.

So a block that says:

```
{{char}} is talking with {{user}} in a busy market square.
```

reaches the AI as:

```
Aria is talking with Alex in a busy market square.
```

There are many more. See the [Macros reference](macros-reference.md) when you need them.

## Settings that shape the writing

A preset also holds **sampler settings**, like **temperature** (higher is more creative and surprising, lower is more focused) and the maximum reply length. The Default preset leaves these to the model's own defaults. See [Sampler settings](sampler-settings.md) to change them.

---

<details markdown>
<summary>Advanced: how the prompt is put together</summary>

Lumiverse walks the block list in order:

1. **Marker blocks** (character description, scenario, persona and so on) are replaced with the matching character or persona data.
2. **Text blocks** have their macros filled in.
3. **World info** slots are filled with any [lorebook](../world-books/index.md) entries that triggered.
4. **Chat history** inserts the conversation.
5. **Special blocks**, such as the Author's Note, are inserted at their set depth.

Each block also has a **role** (system, user or assistant) that tells the AI who is "speaking" it.

If a preset has no blocks, Lumiverse falls back to sending the chat messages as they are. That works, but you lose world info, macros and the Author's Note.

For the exact order macros run in, see [Execution order](execution-order.md).

</details>

<details markdown>
<summary>Advanced: linking presets to connections</summary>

Each connection can be linked to a preset, so switching models also switches to the preset tuned for it. You can still change presets on their own at any time. [Preset profiles](preset-profiles.md) go further and remember which blocks are on for each character or chat.

</details>
