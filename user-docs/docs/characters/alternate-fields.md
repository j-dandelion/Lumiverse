---
title: Alternate Fields & Avatars
---

# Alternate Fields & Avatars

*New to characters? Start with the guide: [Add your first character](index.md).*

Sometimes a character needs a second version: a different description after a time skip, a lighter personality for a comedy chat, or a new outfit. **Alternate fields** and **alternate avatars** let you add those versions to one character, and pick which one each chat uses. You don't need to copy the whole character.

---

## Add an alternate field

You can add versions of the **description**, **personality** and **scenario**.

1. Open the character editor and the **Core Prompts** tab.
2. Above the field you want, click **Add variant** (the **+**).
3. Give the version a name, like "After the time skip", and write its text.
4. Save the character.

The original text is called **Default**. You can add as many versions as you like.

## Add an alternate avatar

1. Open the character editor and the **Identity** tab.
2. Under **Alternate Avatars**, click **+** to upload a picture, or **Add from Gallery** to use one already in the character's gallery. The first picture is the **Primary** one.
3. Crop the picture and confirm. The full picture is still kept for portrait views.
4. Click the avatar's label to rename it. Pictures from the gallery start with their gallery caption.
5. Save the character.

## Use them in a chat

In a chat with the character, click **Alternate fields** (the stacked-layers button in the message box). Pick the version of each field, and the avatar, for this chat.

!!! success "You're done when"
    The chat uses the version you picked, and other chats with the same character keep their own choices.

In a group chat, the button is **Group alternate fields** and lists every member's versions.

---

## Link an avatar to its fields

An avatar can switch the fields with it. For example, picking the "Winter coat" avatar can also pick the "Winter" description and a winter greeting.

1. In the **Identity** tab, under **Alternate Avatars**, click **Link alternate fields** on the avatar.
2. For each field, pick the version that goes with this avatar, or leave it on **Keep current**.
3. Save the character.

Now picking that avatar picks its linked fields too. Picking a field version that belongs to only one avatar also switches to that avatar.

<details markdown>
<summary>How it works</summary>

- The macros `{{description}}`, `{{personality}}` and `{{scenario}}` give the version picked for the chat.
- Each chat remembers its own picks.
- Exporting the character as CHARX keeps all versions and avatars.

</details>

## Related
- [Expressions](expressions.md): show the character's mood in pictures.
