---
title: Regeneration feedback
---

# Regeneration feedback

*New to fixing replies? Start with the guide: [Fix a reply you don't like](messages-and-swipes.md).*

When you ask for a new reply, you usually want something specific to change: shorter, more dialogue, stay in character. **Regeneration feedback** lets you say so, and the AI gets your note with its next try.

---

## Switch it on

1. Open **Settings** (the gear icon) and choose **Chat**.
2. Under **Regeneration Feedback**, tick **Prompt for feedback on regenerate**.

## Use it

1. Click **Regenerate** in the message box, or swipe for a new reply.
2. The **Regeneration Feedback** window opens. Type what you want changed.
3. Click **Regenerate**.

![The Regeneration Feedback window with "Less narration, more dialogue." typed in, and the Regenerate button circled](../assets/guides/chatting/regen-feedback.webp)

!!! success "You're done when"
    A new reply arrives that follows your note.

Don't need to give a note this time? Click **Skip** for a normal new reply. **Cancel** stops without making one.

Tick **Use previous generation as reference** if the AI should see the reply you're replacing, so it can fix it rather than start over. Lumiverse remembers this choice for next time.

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
