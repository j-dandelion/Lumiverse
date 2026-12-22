---
title: The chat screen
---

# The chat screen

*New to chatting? Start with the guide: [Start a chat](starting-a-chat.md).*

Everything you do in a story happens on the chat screen: the messages in the middle, and the message box at the bottom with its buttons.

**Where:** open any chat. Your recent chats are on the home screen.

## Message box buttons

Hover over a button to see its name. You can hide buttons or change their order with **Customize composer**. See [Message Box Buttons](../customization/productivity.md).

| Button | What it does |
|---|---|
| **Back to home** | Leaves the chat for the home screen |
| **Regenerate** | Replaces the latest reply with a new version (a swipe) |
| **Continue** | Has the AI keep writing the same reply |
| **Switch persona for this chat** | Picks who you are in this chat. See [Persona options](../personas/creating-personas.md) |
| **Switch connection** | Changes the AI connection in use. The change applies to every chat |
| **Guided generations** | Turns saved instructions on and off. See [Guided Generation](guided-generation.md) |
| **Quick replies** | Saved messages you can send with one click. See [Quick Replies](quick-replies.md) |
| **Tools** (the wrench) | **Manage Chats**, **New Chat**, **Chat Settings**, **Convert to Group Chat**, **New Group Chat**, **Author's Note**, **Recompile Memories** |
| **Extras** (**⋯**) | **Impersonate**, **Dry Run** and more |
| **Customize composer** | Shows, hides and reorders these buttons |
| **Attach file** (the paperclip) | Sends a picture, sound, video or text file. See [Attachments](attachments.md) |
| **Start speech-to-text** | Talk instead of typing. See [Speech-to-Text](speech-to-text.md) |

Press **Enter** to send and **Shift+Enter** for a new line. Want buttons for bold, italic and quotes? Turn on **Formatting bar** in **Settings → Chat**. A small bar appears above the message box. Click a button to add a pair of symbols, or select some text first to wrap it.

## Message actions

Each message has these actions, on its buttons or when you right-click it:

| Action | What it does |
|---|---|
| **Edit** | Change the text, yours or the AI's. On your own messages, **Save** keeps the change, and **Edit and Send** opens a new branch with the edit and asks for a fresh reply |
| **Copy** | Copies the text |
| **Fork chat here** | Starts a new branch of the story from this message. See [Branch Tree](branching.md) |
| **Prompt Breakdown** (AI replies) | Shows what went into the prompt for that reply. See [Verifying the final prompt](../getting-started/check-what-the-ai-sees.md) |
| **Hide from AI context** | Keeps the message in the chat, but the AI stops seeing it |
| **Delete** | Removes the message for good |

On the latest AI reply, the arrows switch between swipes. **Ctrl+click** the right arrow (**Cmd+click** on a Mac), or press and hold it on a phone, to write a new swipe in the background while you keep reading. **Ctrl+Right Arrow** (**Cmd+Right Arrow**) does the same.

**Edit and Send** is unavailable while another reply is being written. If an AI reply already follows the message you edit, the new branch gets a new swipe on its copy of that reply.

<details markdown>
<summary>Impersonate: let the AI write your reply</summary>

Impersonation writes a draft from your persona's point of view and puts it in the message box for you to check. Choose the default under **Settings → Chat → Default impersonation mode**. A chat or group chat can follow that choice or change it under **Chat Settings → Impersonation Mode**:

- **Preset Prompts** uses the chat's active preset and its impersonate-triggered blocks.
- **Impersonation Preset** builds the full prompt from the dedicated preset picked in Chat Settings, including chat history and its impersonation prompt. It falls back to the active preset when none is picked.
- **One-liner** uses only the chat history and the dedicated preset's impersonation prompt. It adds the preset's assistant prefill only when **Continue Prefill** is on.

The **Impersonate** button follows the chat's choice when one is set, otherwise the default. The first default is One-liner. For all three modes, impersonation prefills are ignored unless **Continue Prefill** is on in the preset. When it's off, the impersonation instruction is sent as the last user message instead.

</details>

<details markdown>
<summary>Swipes and macro variables</summary>

If your preset uses macro variables, each new swipe remembers the variables it started and ended with. A new swipe starts from the state before the original reply, so different versions don't add up. Switching swipes on the latest reply brings back that swipe's variables. Replies made before this feature have no saved history.

</details>

## Manage your chats

Chats save automatically. To search, export or delete chats, click **Tools** (the wrench) and choose **Manage Chats**. Choose **Chats** to search chat names, or **Messages** to search what was said. The home screen's **Search all chats** looks through every chat.

Each chat keeps its own:

- Every message, yours and the character's, with all its swipes
- The [Author's Note](authors-note.md) and its settings
- Which [alternate fields](../characters/alternate-fields.md) and avatar are picked
- The current [expression](../characters/expressions.md)
- Macro variables set in this chat
- Lorebook timing (Sticky and Cooldown counts)
- Its [Summary](loom-summary.md)

## What happens when you send a message

1. Your message is saved to the chat.
2. Lumiverse builds the **prompt**: your preset's blocks, the character, your persona, any lorebook entries, the chat so far, and any macros.
3. The prompt goes to your AI provider through the active **connection**.
4. The reply streams back and appears word by word.
5. When it finishes, the reply is saved as a message.

To see the exact prompt without sending anything, click **Extras** (**⋯**) and choose **Dry Run**. See [Verifying the final prompt](../getting-started/check-what-the-ai-sees.md).

## Related

- [Group Chats](group-chats.md)
- [Branch Tree](branching.md)
- [Author's Note](authors-note.md)
- [How presets work](../presets/understanding-presets.md)
