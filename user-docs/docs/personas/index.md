---
status: guide
title: Personas
---

# Personas

A **persona** is *you* in the story. It gives the AI your name, a short description, and a picture, so the character knows who they're talking to.

Personas are optional. Without one, the AI only knows your username. With one, it can describe you, remember what you look like, and react to who you are.

You'll find them in the **Personas** tab (the theatre-masks icon).

![The Personas panel with one persona selected and its editor open below, showing name, title, avatar and description](../assets/guides/personas/persona-editor.webp)

---

## Make your first persona

1. Open the **Personas** tab.
2. Click **+**, then **New Persona**.
3. Type a name and click **Create**.
4. Click the persona to open it. Add a **Description**, and an avatar if you like.
5. Double-click the persona to start using it.

!!! success "You're done when"
    Your persona's card shows a small badge in its corner (point at it to see **Active**). The AI now uses your persona's name and description in your chats.

[Creating personas](creating-personas.md) has tips on writing a good description.

## Switching personas

You can have as many personas as you like, for different stories or characters.

- **In the Personas tab**: double-click a persona to switch to it.
- **In a chat**: use the persona switcher in the message box.

Each chat remembers its own persona. Switching only affects the next reply; earlier messages stay as they were.

Want a persona to switch on by itself for a certain character? See [Bindings & add-ons](bindings-and-addons.md).

---

## What's on a persona

| Field | What it's for |
|-------|---------------|
| **Name** | What the AI calls you |
| **Title** | A short tagline shown under your name |
| **Description** | Who you are: looks, personality, background |
| **Pronouns** | How the AI should refer to you. Blank means *they / them / their*. |
| **Avatar** | Your picture |
| **Default** | Use this persona automatically in new chats |

<details markdown>
<summary>Advanced fields</summary>

| Field | What it's for |
|-------|---------------|
| **Folder** | Groups personas in the panel |
| **Narrator** | Marks this persona as a narrator who directs the story, rather than a character in it. Presets can check this with the `{{isNarrator}}` macro. |
| **Attached World Book** | A [lorebook](../world-books/index.md) that's active whenever this persona is |

In presets, your persona's name fills in `{{user}}` and its description fills in `{{persona}}`. See the [Macros reference](../presets/macros-reference.md).

</details>

## More about personas

- [Creating personas](creating-personas.md)
- [Bindings & add-ons](bindings-and-addons.md): switch personas automatically, and add optional extra blocks
