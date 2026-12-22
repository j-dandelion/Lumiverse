---
title: Guided generation
---

# Guided generation

*Making your first guide? Start with the guide: [Steer the story](steer-the-story.md).*

A **guide** is a saved instruction for the AI, like "Keep the reply under two paragraphs." Switch it on and every reply follows it, in any chat, until you switch it off. No more typing the same request again and again.

---

## Where guides live

| | Where |
|---|---|
| **Make or edit guides** | **Settings** (the gear icon) → **Guided Gen** → **New Guide**. The instruction goes in the big box at the bottom. |
| **Switch them on or off** | **Guided generations** (the compass) in the message box. Click a guide to switch it between **ON** and **OFF**. The compass shows how many are on. |
| **Switch all off** | **Disable all guided generations** at the top of the same menu. |

![The Guided generations menu open above the message box, with Keep it short switched on and two other guides off](../assets/guides/chatting/guided-generations.webp)

## Persistent or one-shot

Each guide has a mode:

- **Persistent** stays on until you switch it off. Good for "keep it short".
- **One-shot** switches itself off after one reply. Good for "write the next reply as a flashback".

You can have several guides on at once. They all apply.

## Switch on by itself

A guide can switch on by itself in one place only: with one connection, in one chat, or with one character. Set this while editing the guide, under **Automatic activation scope**, then pick the target. In the chat menu, such a guide is marked **AUTO**.

<details markdown>
<summary>Where the guide goes in the prompt</summary>

Choose this while editing a guide:

| Position | Where the instruction goes |
|----------|----------------------------|
| **System** | As its own system message |
| **Before message** | At the start of your last message |
| **After message** | At the end of your last message |

Guides with the same position are joined together. The instruction can use [macros](../presets/macros-reference.md).

</details>

## Related
- [Author's Note](authors-note.md): a hidden note for one chat.
- [Quick replies](quick-replies.md): saved messages you can put in the message box with one click.
