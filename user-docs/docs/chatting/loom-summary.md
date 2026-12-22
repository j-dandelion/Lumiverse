---
title: Summary
---

# Summary

*New to memory? Start with the guide: [Keep long chats on track](which-memory.md).*

**Summary** (also called **Loom Summary**) keeps a short "story so far" for each chat. The AI writes it from the chat, or you write it yourself. The AI reads it with every reply, so it remembers what happened even after old messages drop out of what it reads.

Summary needs no embeddings and no extra setup. Not sure which memory tool you need? See [Keep long chats on track](which-memory.md)

---

## Make a summary

1. Open a chat, then open the drawer and click the **Summary** tab.
2. Click **Generate** (the play button). The AI writes a summary of the recent messages.
3. Read it. Fix anything it got wrong, then click **Save** (the disk button).

![The Summary tab with a story summary in the box and the Generate button circled](../assets/guides/chatting/summary-generate.webp)

!!! success "You're done when"
    The tab says **Summary exists for this chat**. The **Default** preset sends the summary to the AI from the next reply on.

You can also skip **Generate** and type a summary yourself, then click **Save**.

## The buttons

| Button | What it does |
|---|---|
| **Generate** (play) | Updates the summary from the recent messages and the summary you already have |
| **Refresh** (circle arrows) | Loads the saved summary again |
| **Clear** (bin) | Deletes this chat's summary |
| **Save** (disk) | Saves your changes |
| **Rebuild from scratch** (hammer) | Writes a new summary from the whole chat, in batches. This can take several requests. |

## Keep it up to date

Under **Summarization Mode**, pick one:

| Mode | What happens |
|---|---|
| **Disabled** (the default) | No automatic updates. **Generate** still works. |
| **Automatic** | Updates the summary every few messages. Set how often in **Interval** (10 by default). |
| **Manual** | Updates only when you click **Generate**. |

Turning summarization off doesn't delete a saved summary. Click **Clear** for that.

Each update is a request to your AI provider. To use a different connection for summaries, open **API Source** (shown in Automatic and Manual mode) and pick **Dedicated Connection**.

---

<details markdown>
<summary>All the settings</summary>

| Setting | What it does |
|---|---|
| **Interval** (Automatic) | Update after this many new messages |
| **Context** (Automatic) | How many recent messages an automatic update reads |
| **Message lag** (Automatic) | Leave the newest messages out until they settle, so you can still swipe or edit them |
| **Manual Context** | How many recent messages **Generate** reads |
| **API Source** | **Active Connection** (the one you chat with) or **Dedicated Connection** |
| **Request Timeout** | How long to wait for a summary, in milliseconds |
| **Message Limit** | **Limit messages in context** sends only the newest messages to the AI. It doesn't summarize the rest, so keep a summary saved if you turn this on. |
| **Context Anchor Warning** | Warns when few tokens are left before a protected message. 0 turns it off. |
| **Prompt Template** | The instructions the AI follows when it writes the summary. **Reset** restores the default. |

An update reads the old summary plus the recent messages. It doesn't reread the whole chat, so it can miss or misread things. Check it after big moments.

</details>

<details markdown>
<summary>Using your own preset</summary>

The summary reaches the AI through the `{{loomSummary}}` macro. The **Default** preset has it in the **Story Summary** block. If your preset has no such block, add one before the chat history:

```text
Story so far:
{{loomSummary}}
```

The macro only reads the saved summary. It is empty if this chat has none. To see what the AI received, click **Extras** (the **⋯** button) in the message box and choose **Dry Run**. See [Check what the AI sees](../getting-started/check-what-the-ai-sees.md).

Summary is separate from [long-term memory](memory.md) and [Memory Cortex](memory-cortex.md). **Recompile Memories** and Cortex's **Rebuild** don't touch it, and Cortex's `{{arc}}` doesn't read it.

</details>

<details markdown>
<summary>Troubleshooting</summary>

| Problem | What to check |
|---|---|
| The AI ignores the summary | Your preset needs a block with `{{loomSummary}}` that is turned on. |
| **Generate** fails | Check the connection it uses (see **API Source**) and the **Request Timeout**. Embedding settings don't affect it. |
| Older events are missing | Fix the text by hand, or click **Rebuild from scratch**. |
| The summary still shows after turning it off | **Disabled** keeps the saved text. Click **Clear**. |

</details>

<details markdown>
<summary>Where the summary goes in what the AI reads</summary>

The **Default** preset has a **Summaries** group with three blocks, all on:

| Block | What it adds |
|---|---|
| **Cortex** | Memory Cortex's people, places and story arcs, when Cortex is on |
| **Story Summary** | The saved summary (`{{loomSummary}}`) |
| **Chat Memories** | Old passages from long-term memory (`{{memories}}`) |

Each block is empty until its tool has something to give. Databank results go in just before the chat messages unless your preset says where. Lorebook entries go where their **Position** says (see [Positions & depth](../world-books/positions-and-depth.md)).

If you use another preset, check that it has these blocks. [How presets work](../presets/understanding-presets.md) shows how to look.

</details>

## Related
- [Long-term memory](memory.md): let the AI look up old passages too.
