---
title: Regeneration feedback
---

# Regeneration feedback

*New to fixing replies? Start with the guide: [Fix a reply you don't like](messages-and-swipes.md).*

When you ask for a new reply, you usually want something specific to change: shorter, more dialogue, stay in character. **Regeneration feedback** lets you say so, and the AI gets your note with its next try.

---

## Switch it on

**Where:** **Settings** (the gear icon) → **Chat** → **Regeneration Feedback** → **Prompt for feedback on regenerate**.

From then on, **Regenerate** or a swipe for a new reply opens the **Regeneration Feedback** window first.

![The Regeneration Feedback window with "Less narration, more dialogue." typed in, and the Regenerate button circled](../assets/guides/chatting/regen-feedback.webp)

| Button or box | What it does |
|---|---|
| **Regenerate** | Makes a new reply with your note |
| **Skip** | Makes a normal new reply, with no note |
| **Cancel** | Stops without making one |
| **Use previous generation as reference** | Lets the AI see the reply you're replacing, so it can fix it rather than start over. Lumiverse remembers this choice. |

---

## Notes that work well

- "Less narration, more dialogue."
- "Stay in character. No modern slang."
- "Too short. Aim for three or four paragraphs."
- "Focus on how she feels, not the action."

<details markdown>
<summary>Where the note goes</summary>

These options are in **Settings → Chat**, under **Regeneration Feedback**.

- **Injection position**: **User Message** adds the note to the end of your last message. **System Prompt** adds it to the end of the system prompt.
- **Include previous generation as reference in feedback**: the same choice as the box in the window.
- **Feedback prompt format**: the text that wraps your note. `{{$regenInput}}` is where your note goes, and other macros work too. The default is `[OOC: {{$regenInput}}]`.

</details>

## Related
- [Fix a reply you don't like](messages-and-swipes.md): more ways to get a different reply.
- [Guided generation](guided-generation.md): instructions that apply to every reply until you switch them off.
