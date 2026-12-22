---
title: Bindings & Add-Ons
---

# Bindings & Add-Ons

*New to personas? Start with the guide: [Set up your persona](index.md).*

**Bindings** switch to the right persona for you when you open a chat. **Add-ons** are extra bits of persona text you can turn on and off, like "Injured" or "Has a pet", without rewriting your persona.

You set all of this in the persona editor. Open the **Personas** tab in the drawer and click a persona card to open its editor.

---

## Bind a persona to a character

1. Open a chat with the character.
2. In the **Personas** tab, click the persona you want to use with them.
3. In the editor, click the link button next to **Bind to** *character name*. The label changes to **Bound to** *character name*.

From now on, opening a chat with that character switches to this persona. Click the link button again to unbind.

If the persona has add-ons, a **Bind Add-Ons** button also appears. It saves which add-ons are on right now, so the binding turns on the same ones each time. Use **Rebind Add-Ons** later to save a new set.

!!! info "The button only shows in a chat"
    The binding row appears when a chat is open, because it binds to that chat's character.

---

## Bind a persona to character tags

To cover many characters at once, bind the persona to their tags.

1. In the persona editor, find **Tag Auto-Bind**.
2. Pick one or more tags in **Choose character tags**.
3. With two or more tags, choose **Any tag** or **All tags**.

Opening a chat with a character that matches switches to this persona. **Bind Add-Ons** saves the current add-on set for this tag rule too. **Clear** removes the rule.

<details markdown>
<summary>When two rules match</summary>

- A character binding always wins over a tag rule.
- If two or more personas match the same character through tags, Lumiverse doesn't switch at all. Bind the persona to that character directly to settle it.

</details>

---

## Add-ons

An add-on has a name and some text. When it's on, its text is added to your persona description in the prompt.

### Make an add-on

1. In the persona editor, click **Add-Ons**. The **Persona Add-Ons** window opens.
2. Click **Add add-on**.
3. Type a name and the text.
4. Use the switch to turn it on or off.

The window's **Default Persona Add-Ons** are the ones used in chats that have no binding or chat-only change.

### Turn add-ons on and off in a chat

Click the **Persona add-ons** button in the message box row. A list of your add-ons opens with a switch for each. A change takes effect on the next reply.

Changes made here only apply to **this chat**. The button shows a small number when this chat differs from your defaults. Use **+** in the list to make a new add-on just for this chat.

### Alternate art

Each add-on can carry its own picture. In the add-on, use **Set alternate persona art**. While that add-on is on, your persona uses that picture. Handy for outfits or forms.

If several add-ons with art are on, the one you turned on last wins.

<details markdown>
<summary>Outlets (for preset builders)</summary>

Give an add-on an **Outlet** name, like `character-details`, and its text no longer goes into your persona description. It goes wherever you put `{{persona_outlet::character-details}}` instead, such as a preset block. Add-ons with the same outlet are joined in their list order. Persona outlets are separate from lorebook outlets, even if the names match.

</details>

---

## Global add-ons

A global add-on is one you can reuse on many personas. Edit it once and every persona that uses it gets the change.

1. Open the **Global add-ons library** with the globe button in the Personas toolbar, or **Global Library** in the persona editor.
2. Click **Add Global Add-On** and fill in the name and text. It saves as you type.
3. To use it, open a persona's **Add-Ons** window and click **Attach Global Add-On**.

Each persona gets its own switch for an attached add-on, and its own alternate art.

---

## Examples

| Name | Text |
|------|------|
| Has a Pet | Alex is always with a small calico cat named Patches. |
| Injured | Alex's right arm is in a sling and they're a bit clumsy. |
| Knows the Secret | Alex has found out the truth but hasn't told anyone. |

## Related
- [Personas](index.md)
- [Macros reference](../presets/macros-reference.md)
