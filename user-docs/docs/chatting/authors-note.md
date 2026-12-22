---
title: Author's Note
---

# Author's Note

*Using it for the first time? Start with the guide: [Steer the story](steer-the-story.md).*

The **Author's Note** is a short note to the AI that rides along with every reply in this chat. The characters never see it, but it shapes how the AI writes. Think of it as a director whispering from the side of the stage.

Use it to set the mood, keep a detail in mind, or push the story somewhere.

---

**Where:** in a chat, **Tools** (the wrench) in the message box → **Author's Note**.

![The Author's Note panel with a note typed in, Depth from latest message set to 4, and Role set to System](../assets/guides/chatting/authors-note-panel.webp)

The note saves by itself, and **×** closes the panel. While a note is in use, the panel's title says **Author's Note · Active**, and it's used from the next reply on.

## Example notes

- `[Style: vivid details, slow pacing.]`
- `[The storm is getting worse. The power could go out at any moment.]`
- `[Write the next reply as a flashback to the character's childhood.]`

Each chat has its own note. Change it as the story moves on, and clear the box to stop using it.

!!! tip "Short and in brackets"
    One or two sentences work best. Square brackets help the AI see it as an instruction, not dialogue.

---

<details markdown>
<summary>Depth and role</summary>

**Depth from latest message** sets where the note goes in the chat history. Only chat messages count.

| Depth | Where the note goes |
|-------|---------------------|
| **0** | After the latest message |
| **1** | Just before the latest message |
| **4** (the default) | Before the four latest messages |

The closer the note is to the end, the stronger its effect. If the depth is bigger than the number of messages, the note goes before the oldest one.

**Role** sends the note as a **System**, **User** or **Assistant** message. **System** (the default) suits most notes.

</details>

## Related
- [Guided generation](guided-generation.md): saved instructions you can switch on in any chat.
- [Regeneration feedback](regen-feedback.md): tell the AI what to change when you ask for a new reply.
