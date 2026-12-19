---
title: Expressions
---

# Expressions

**Expressions** are pictures of a character showing different feelings: happy, sad, angry and so on. After each reply, Lumiverse picks the one that fits the moment and shows it, like a visual novel.

You give each picture a short label, like `happy`. A small AI call reads the latest messages and picks the label that fits.

---

## Add expressions

1. Open the character editor: in the **Chars** tab, hover over the character and click **Edit character** (the pencil).
2. Open the **Expressions** tab.
3. Add pictures in one of these ways:

| Button | What it does |
|---|---|
| **Import ZIP** | Upload a ZIP of pictures. Each file name becomes a label, so `happy.png` becomes `happy`. |
| **Upload Images** | Upload one or more picture files, and type a label for each. |
| **Add from Gallery** | Use pictures already in the character's **Gallery** tab. |
| **Fetch from Chub** | For a card imported from Chub, download its expression pack if it has one. |

4. Make sure **Enable expression display** is on.

!!! success "You're done when"
    You chat with the character, and the picture changes to match the mood after a reply.

A ZIP for one character can look like this:

```
expressions.zip
├── neutral.png
├── happy.png
├── sad.png
├── angry.png
└── surprised.png
```

Four to six well-chosen expressions are plenty. Pictures with transparent backgrounds look best.

---

## Settings in the Expressions tab

| Setting | What it does |
|---|---|
| **Enable expression display** | Shows the expression pictures during chat. |
| **Use expressions as chat avatars** | Uses the current expression as the character's picture next to their messages. |
| **Default expression** | The picture shown before any expression has been picked. |
| **Messages to analyze** | How many recent messages the AI reads to pick an expression. |
| **Connection Profile** and **Model** | Which AI picks the expression. **Use sidecar default** uses the sidecar set in the **Council** tab. |

Under **Expression Detection**, choose how the expression is picked:

| Mode | What happens |
|---|---|
| **Automatic** | A small AI call after each reply picks the expression. Works without Council. |
| **Council Tool Only** | The **Expression Detector** tool picks it, as part of [Council](../council/council-tools.md). Council must be on, with that tool given to a member. |
| **Off** | Nothing is picked automatically. The default expression stays. |

<details markdown>
<summary>Cards with several characters</summary>

**Multi-Character Mode** gives each character on one card their own set of expressions. Click **Add Character** to add a group, and add expressions to each group. After each message, Lumiverse works out who is speaking and picks their expression. **Switch to Single-Character** goes back to one set.

</details>

!!! tip "Make expressions in the Weaver"
    For a character built in the [Dream Weaver](../weaver/visual-studio.md), the Visual Studio can make a full set of expressions from the portrait.

## Next

- [Alternate fields & avatars](alternate-fields.md): give a character more than one look or description.
