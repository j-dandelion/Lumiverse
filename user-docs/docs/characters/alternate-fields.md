---
title: Alternate Fields & Avatars
---

# Alternate Fields & Avatars

*New to characters? Start with the guide: [Write your own character](creating-characters.md).*

Sometimes a character needs a second version: a different description after a time skip, a lighter personality for a comedy chat, or a new outfit. **Alternate fields** and **alternate avatars** let you add those versions to one character, and pick which one each chat uses. You don't need to copy the whole character.

---

## Alternate fields

**Where:** character editor > **Core Prompts** tab > **Add variant** (the **+**) above the field.

You can add versions of the **description**, **personality** and **scenario**, as many as you like. Each version has a name, like "After the time skip", and its own text. The original text is called **Default**. Save the character to keep them.

## Alternate avatars

**Where:** character editor > **Identity** tab > **Alternate Avatars**.

| Control | What it does |
|---|---|
| **+** | Upload a picture. You crop it after uploading; the full picture is still kept for portrait views. |
| **Add from Gallery** | Use a picture already in the character's gallery. It starts with its gallery caption as its label. |
| The avatar's label | Click it to rename the avatar. |
| **Link alternate fields** | Tie field versions to this avatar (see below). |

The first picture is the **Primary** one. Save the character to keep changes.

## Pick versions for a chat

In a chat with the character, click **Alternate fields** (the stacked-layers button in the message box) and pick the version of each field, and the avatar, for this chat. Each chat keeps its own picks, so other chats with the same character aren't changed.

In a group chat, the button is **Group alternate fields** and lists every member's versions.

## Link an avatar to its fields

An avatar can switch the fields with it. For example, picking the "Winter coat" avatar can also pick the "Winter" description and a winter greeting.

Click **Link alternate fields** on the avatar, and for each field pick the version that goes with it, or leave it on **Keep current**. Then save the character.

Now picking that avatar picks its linked fields too. Picking a field version that belongs to only one avatar also switches to that avatar.

<details markdown>
<summary>How it works</summary>

- The macros `{{description}}`, `{{personality}}` and `{{scenario}}` give the version picked for the chat.
- Exporting the character as CHARX keeps all versions and avatars.

</details>

## Related
- [Expressions](expressions.md): show the character's mood in pictures.
