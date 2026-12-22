---
title: Persona options
---

# Persona options

*New to personas? Start with the guide: [Set up your persona](index.md).*

A **persona** is you in the story: the name, description and picture the AI uses for you.

**Where:** **Personas** tab (the theatre-masks icon). **+** → **New Persona** makes one; click a persona to open its editor. Changes save as you go.

## Fields

| Field | What it's for |
|-------|---------------|
| **Name** (required) | What the AI calls you. Fills in `{{user}}` in prompts. |
| **Title** | A short tagline shown under your name |
| **Description** | Who you are: looks, personality, background. Fills in `{{persona}}` in prompts. |
| **Pronouns** | Subjective, objective and possessive forms, like *she / her / her*. Blank fields mean *they / them / their*. |
| **Avatar** | Your picture |
| **Default** | Use this persona automatically in new chats |
| **Folder** | Groups personas in the panel |
| **Narrator** | Marks this persona as a narrator who directs the story rather than a character in it |
| **Attached World Book** | A [lorebook](../world-books/index.md) that's active whenever this persona is. The menu says **No lorebook** until you pick one. |

## Default persona

The default persona is active whenever you start a new chat, unless a [binding](bindings-and-addons.md) picks another one. Only one persona can be the default: setting a new one clears the old one.

## Switching

- **Personas tab:** double-click a persona.
- **In a chat:** the persona switcher in the message box (**Switch persona for this chat**).

Each chat remembers its own persona. A switch takes effect on the next reply; earlier messages keep the persona that was active when they were written.

## Narrator mode

Turn on **Narrator** for a persona that directs the story instead of playing a part in it. Prompts can check it: `{{isNarrator}}` becomes `yes`, so a preset can use `{{if::{{isNarrator}}}}…{{/if}}` to change its instructions, for example to third-person narration.

## Writing a good description

```
Name: Alex Rowan
Age: 28
Appearance: Tall and weathered, usually in a salt-stained coat.
Calm in a crisis, sarcastic otherwise. Works as a ship's navigator.
Deflects with jokes when uncomfortable.
```

Match the character's level of detail: a detailed character works best with a detailed persona. For casual chats, a short description is fine.

## Folders

Type a folder name on a persona, and personas with the same name are grouped together, like "Fantasy OCs" or "Modern settings". Personas without a folder appear in a general group.

## Duplicating

**Duplicate** makes a copy with "(Copy)" added to the name. The copy is never the default.

## Related

- [Bindings & add-ons](bindings-and-addons.md)
- [Macros](../customization/macros.md)
