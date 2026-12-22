---
title: OOC comments
---

# OOC comments

*New to chatting? Start with the guide: [Start a chat](starting-a-chat.md).*

**OOC** means "out of character". An OOC comment is a short side note that sits next to the story, like a friend reading along and reacting. Lumiverse shows it in its own box, apart from the story text.

![A reply from Captain Mira Vale with a short comment from Lumia shown in its own card below the story text](../assets/guides/chatting/ooc-social-card.webp)

The comments come from Lumia, or from the Lumia definition you picked under **Lumia Selection** in the **Council** tab. When Council mode is on, your [Council](../council/index.md) members comment instead.

---

## Ask the AI to write them

OOC comments only appear if your preset asks for them. In the default preset, the **Lumia OOC** block does this, and it starts switched off.

Open the **Preset** tab and switch on the **Lumia OOC** block. See [Presets](../presets/index.md) if you haven't used blocks before.

## Choose how they look

1. Open the **Council** tab and click **OOC** at the top of the panel.
2. Make sure **Enable OOC comments** is ticked. It's on from the start.
3. Pick a **Display Style**.

![The OOC view of the Council tab with Enable OOC comments ticked, Display Style set to Social Card, and an empty OOC Interval](../assets/guides/chatting/ooc-settings.webp)

!!! success "You're done when"
    A reply comes back with a comment in its own box, like the Lumia card above. Not every reply gets one.

---

## Display styles

| Style | How it looks |
|-------|--------------|
| **Social Card** | A card with a picture, a name and "weaving through the Loom" |
| **Margin Note** | A small note at the side, switching left and right |
| **Whisper Bubble** | A speech bubble that starts "[Name] whispers…" |
| **Raw Text** | Plain text with almost no styling |
| **IRC Chat Room** | A fold-out, old-style chat room called `#LumiaCouncil`. Tick **L33tspeak Handles** for hacker-style names. Works well with Council. |

## How often they appear

**OOC Interval** sets the number of messages between comments, from 1 to 50. Leave it empty and the AI decides when a comment fits. Start with it empty.

To hide OOC comments, untick **Enable OOC comments**.

<details markdown>
<summary>For preset authors: OOC macros</summary>

These macros write the instructions that ask the AI for OOC comments. The default preset's **Lumia OOC** block uses `{{lumiaOOC}}`.

| Macro | What it adds |
|-------|--------------|
| `{{lumiaOOC}}` | The main OOC instructions. Adapts to Council mode and the IRC style. |
| `{{lumiaOOCErotic}}` | A flirtatious variant (Mirror & Synapse) |
| `{{lumiaOOCEroticBleed}}` | A variant where the comment breaks into the middle of the scene |
| `{{lumiaOOCTrigger}}` | A countdown, or a note that it's time for a comment, based on the interval |

The AI wraps its comment in a `<lumiaooc>` tag, which Lumiverse finds and shows in your chosen style.

</details>

## Related
- [Council](../council/index.md): several AI helpers that plan each reply together, and can each leave OOC comments.
