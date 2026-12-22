---
title: Character editor
---

# Character editor

*Writing a character from scratch? Start with the guide: [Write your own character](creating-characters.md).*

The character editor holds everything on a character card. Only **Name** is required. The more you fill in, the better the AI knows who to play.

**Where:** **Chars** tab → hover over a character → **Edit character** (the pencil). A new character opens here by itself. Changes save by themselves.

## The tabs

| Tab | What's on it |
|---|---|
| **Core Prompts** | **Description**, **Personality**, **Scenario** |
| **System** | **System Prompt**, **Post-History Instructions** |
| **Greetings** | **First Message**, **Message Examples**, **Alternate Greetings** (**Add Greeting**) |
| **Identity** | **Alternate Character Name**, **Creator**, **Original Source**, **Creator Notes**, **Folder**, **Tags** |
| **Gallery** | Pictures for this character, and **Embedded Images** to save a card's web pictures locally |
| **Expressions** | Mood pictures. See [Expressions](expressions.md) |
| **Voice** | The voice used when this character's replies are read aloud. Unset means the global voice |
| **Image LoRA** | A LoRA (a small add-on for ComfyUI, SwarmUI or SD API image models) and base tags, used when making pictures of this character |
| **Advanced** | **Attached World Books**, **Embedded Lorebook**, **Character-Bound Regex Scripts** |

The name is the text at the top of the editor. Click the round picture beside it to change the avatar.

## The fields

| Field | What it's for |
|---|---|
| **Name** | What the character is called. `{{char}}` in prompts becomes this name. |
| **Description** | The most important field: looks, background, personality, relationships, anything the AI should always know. |
| **Personality** | A short summary of traits, like "curious, stubborn, secretly kind". Sent separately from the description, so don't repeat yourself. |
| **Scenario** | Where the story starts and what's going on. |
| **First Message** | The message that opens every new chat. It sets the tone, so write it in the character's voice. |
| **Alternate Greetings** | Other openings. When you start a chat, Lumiverse asks which one to use. |
| **Message Examples** | Sample lines that show *how* the character talks. Not part of the chat itself. |
| **System Prompt** | Direct instructions to the AI about how to play this character, like "Write in third person. Keep replies to 2-4 paragraphs." |
| **Post-History Instructions** | Like the system prompt, but placed after the chat history, right before the AI replies. Good for reminders. |
| **Creator Notes** | Notes for people. The AI never sees these. |
| **Original Source** | A link to where the card came from, or a Chub `creator/character` path. It travels with exported cards. |
| **Tags** | Labels to sort and filter your characters. Prompts can use them too (see [Character Tags macros](../presets/macros-reference.md#character-tags)). |

<details markdown>
<summary>How to write Message Examples</summary>

Separate example conversations with `<START>`:

```
<START>
{{user}}: How are you today?
{{char}}: *adjusts glasses* Oh, you know. Same old existential dread, different Tuesday. *smirks* At least the coffee's decent.
```

The AI uses these for tone and style only.

</details>

## Avatars

Click the avatar to upload a picture: PNG, JPG, WebP or GIF. Animated WebP and animated PNG keep their animation in the gallery, on the home screen and in avatar crops. If an older avatar was saved as a still crop, upload and crop the animated original again to bring the animation back.

## Editor buttons

The buttons at the top of the editor (hover over each to see its name). On a narrow screen, some are under **⋯** (**More character actions**).

| Button | What it does |
|---|---|
| **Character prompt counts** | How much of the AI's memory each field takes |
| **Create persona from card** | Makes a persona from this character |
| **Update from card** | Updates this character from a newer card file. See [Importing & updating cards](importing-characters.md#update-a-character-you-already-have) |
| **Duplicate** | Makes a full copy with "(Copy)" added to the name |
| **Export as JSON (CCSv3)** | Just the character data. Smallest, works everywhere |
| **Export as PNG (Embedded)** | The avatar picture with the character hidden inside. The usual way to share |
| **Export as CHARX (Lumiverse)** | A bundle with expressions, alternate fields and avatars. The most complete |

## The character list

In the **Chars** tab you can search, filter by tag, sort, and mark favorites. To search inside cards too (greetings, descriptions, notes and so on), change **Search in** from **Names, creators & tags** to **All fields**. Each word needs at least 3 letters. You can switch between grid, list and single views.

## Related

- [Importing & updating cards](importing-characters.md)
- [Alternate fields & avatars](alternate-fields.md)
- [Expressions](expressions.md)
- [Persona options](../personas/creating-personas.md)
