---
status: guide
title: Messages & swipes
---

# Messages & swipes

The AI won't always write what you hoped. That's normal, and it's easy to fix: ask for another version, edit it, or have it keep going.

---

## Get a different reply (swipe)

Each AI reply can have several versions, called **swipes**. Think of them as a deck of cards for the same moment in the story.

- **Swipe right** on the AI's latest message (or click its right arrow) to ask for a new version.
- **Swipe left** to go back to an earlier version.
- Click **Regenerate** in the message box to replace the latest reply with a new swipe.

Nothing is lost: every version stays in the deck. The one showing is the one the AI remembers from then on.

![An AI reply showing 2 / 2 between its left and right arrows, with the right arrow circled](../assets/guides/chatting/swipe-arrows.webp)

!!! tip "Try a few"
    Many people generate a few swipes and keep the best one. You can also edit a swipe to keep the good parts.

!!! tip "Make a new swipe while you keep reading"
    On the latest reply, **Ctrl+click** the right arrow (**Cmd+click** on a Mac), or press and hold it on a phone. A new swipe is written in the background while the current one stays on screen. A dot on the arrow pulses while it works and stays lit when it's ready. **Ctrl+Right Arrow** (**Cmd+Right Arrow** on a Mac) does the same.

## Edit a message

Click **Edit** on any message, yours or the AI's, to change its text. You can also right-click a message and choose **Edit**.

The editor gives user-authored messages two ways to finish:

| Action | Result |
|--------|--------|
| **Save** | Saves the revised text without asking the AI for another response. |
| **Edit and Send** | Creates and opens a new branch, preserving the original conversation. Lumiverse applies the edit there and immediately asks the AI to respond again. If an assistant reply already follows that turn, the branch receives a new swipe on its copy of that reply; at the end of a chat, it receives the next assistant message. |

**Edit and Send** is unavailable while another response is streaming.

Editing a character's message also updates the current swipe — so the content stays consistent.

## Ask it to keep going

If a reply stops too early, click **Continue** in the message box. The AI adds to the same message instead of writing a new one.

## Stop a reply

Click **Stop** while the AI is writing. What it wrote so far is kept, so you can edit it, delete it, or swipe for a new one.

## More message actions

Each message also has:

- **Copy**: copy the text.
- **Fork chat here**: start a new branch of the story from this message, keeping the original. See [Branching](branching.md).
- **Prompt Breakdown** (AI replies only): see what went into the prompt for that reply. See [Check what the AI sees](../getting-started/check-what-the-ai-sees.md).
- **Hide from AI context**: keep the message in the chat but stop the AI from seeing it.
- **Delete**: remove the message for good.

Press **Shift+Enter** in the message box for a new line without sending.

Want buttons for bold, italic and quotes? Turn on **Formatting bar** in **Settings → Chat**. A small bar appears above the message box. Click a button to add a pair of symbols, or select some text first to wrap it.

<details markdown>
<summary>Swipes and macro variables</summary>

If your preset uses macro variables, each new swipe remembers the variables it started and ended with. A new swipe starts from the state before the original reply, so different versions don't add up. Switching swipes on the latest reply brings back that swipe's variables. Replies made before this feature have no saved history.

</details>

---

<details markdown>
<summary>Impersonate: let the AI write your reply</summary>

Impersonation generates a draft from your persona's point of view and places it in the input box for review. Choose the account-wide default under **Settings → Chat → Default impersonation mode**. A chat or group chat can inherit that choice or override it under **Chat Settings → Impersonation Mode**:

- **Preset Prompts** uses the chat's active preset and its impersonate-triggered blocks.
- **Impersonation Preset** fully assembles the dedicated preset selected in Chat Settings, including chat history and its impersonation prompt. It falls back to the active preset when none is selected.
- **One-liner** uses only chat history and the dedicated preset's impersonation prompt. It adds the preset's assistant prefill only when **Continue Prefill** is enabled.

The input-bar **Impersonate** button uses the chat override when one is set and otherwise follows the global default. The initial global default is One-liner, and the dedicated impersonation preset does not replace the chat's main preset.
For both full-preset options and One-liner, impersonation prefills are ignored unless **Continue Prefill** is enabled in the selected preset. When it is disabled, the impersonation instruction is sent as the final user message instead; when enabled, it is followed by the preset's partial assistant prefill.

</details>

<details markdown>
<summary>Dry Run: see exactly what the AI receives</summary>

Before sending a real request, you can preview exactly what the AI will see:

1. Click **Extras** (the **⋯** button) in the message box and choose **Dry Run**.
2. Lumiverse builds the full prompt (preset, character, lorebook entries, macros) without calling the AI.
3. A window shows the full message list, how many tokens each part uses, and the settings.

To see what went into a reply you already got, click the bar-chart button (**Prompt Breakdown**) on that reply. [Check what the AI sees](../getting-started/check-what-the-ai-sees.md) shows how to read both, including the raw text.

</details>
