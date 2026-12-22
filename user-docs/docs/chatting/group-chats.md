---
title: Group chats
---

# Group chats

*Starting your first group? Follow the guide: [Start a group chat](start-a-group-chat.md).*

A group chat has two or more characters in the same story. They talk to you and to each other.

---

## Creating a group

**Where:** **Chars** tab → **New Group Chat** (the two-people button near the right end of the row under the search box). From inside a chat: **Tools** (the wrench) → **New Group Chat**.

The window has three steps: pick at least two characters, pick the opening message (from any of them), then name the group and set the [group settings](#group-settings). The name is filled in from the characters' names.

**Convert to Group Chat**, also under **Tools**, turns the one-on-one chat you're in into a group.

## Who talks

After you send a message, one character replies, picked by the **Group Response Order**. To choose yourself:

- **Click a character's picture** in the row at the top to have them reply now.
- **Mention them** in your message with **@** and their name, like `@captain-mira-vale`. They reply first. Mention several people and they take turns.

## Add, mute or remove characters

- **Add**: click **+** at the end of the row of pictures, then pick a character.
- **Mute**: right-click a character's picture (or press and hold on a phone) and choose **Mute**. They stay in the story but don't reply on their own. You can still click their picture or mention them.
- **Remove**: right-click their picture and choose **Remove from Group**. A group always keeps at least two characters.

The same menu has **Force Generate** (same as clicking the picture) and **Voice…** for a voice in this chat only.

!!! tip "Keep groups small"
    Two to four characters work best. Characters with clearly different voices are easier for the AI to keep apart. Mute anyone who isn't part of the scene right now.

## Find your group chats

In the **Chars** tab, click the **Group Chats** filter (the two-people button next to the star) to see all your group chats.

To change a group's settings later, click **Tools** in the message box and choose **Group Settings**.

---

## Group settings

You set these when you create a group, and later under **Tools → Group Settings**.

| Setting | What it does |
|---------|--------------|
| **Character Card Macros** | How card macros like `{{description}}` fill in: **Swap cards on each turn** (only the speaker's card), **Merge all unmuted member cards**, or **Merge all member cards** |
| **Group Lorebooks** | Which characters' lorebooks are active: follow the card setting, **Active speaker only**, **All unmuted members**, or **All members** |
| **Group Response Order** | **Sequential** or **Random** order for who replies. Mentions always go first. |
| **Group Scenario** | Each character's own scenario, one character's scenario for everyone, or a **Custom scenario** |
| **Talkativeness per Character** | How chatty each character is |

<details markdown>
<summary>Group chat macros</summary>

These macros are useful in presets made for group chats:

| Macro | Resolves to |
|-------|-------------|
| `{{group}}` | All character names, separated by commas |
| `{{groupNotMuted}}` | Names of characters who aren't muted |
| `{{groupOthers}}` | Names of the characters other than the one replying |
| `{{groupMemberCount}}` | Number of characters in the group |
| `{{groupLastSpeaker}}` | Name of the character who spoke last |
| `{{isGroupChat}}` | "yes" or "no" |
| `{{charGroupFocused}}` | Name of the character replying now |
| `{{charGroupFocusedDescription}}` | That character's description |
| `{{charGroupFocusedPersonality}}` | That character's personality |
| `{{groupCardMode}}` | The card setting: "solo", "swap", "merge" or "merge_ignore_muted" |

See the [Macros reference](../presets/macros-reference.md) for more.

</details>

## Related
- [Branch Tree](branching.md): try a different direction without losing the original.
- [Fix a reply you don't like](messages-and-swipes.md): get a different reply or edit one.
