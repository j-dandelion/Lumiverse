---
status: guide
title: Which memory should I use?
---

# Which memory should I use?

The AI can only read so much at once. In a long chat, the oldest messages drop out of what it reads, and it starts to forget things: a name, a promise, how the story began.

Lumiverse has a few tools that help it remember. They do different jobs, and you can use more than one.

!!! tip "Short answer"
    Start with **Summary**. It needs no extra setup. Add **Long-term memory** when your chats get long and you have an embeddings provider.

---

## The options

| Tool | What the AI gets | What it needs | Good for |
|---|---|---|---|
| [Summary](loom-summary.md) | A short "story so far" that you can read and edit | Nothing extra. It uses your chat connection. | Any long story |
| [Long-term memory](memory.md) | Old passages from this chat that match what's happening now | An embeddings provider | Long chats where exact old moments matter |
| [Memory Cortex](memory-cortex.md) | The people, places and things it tracks, on top of long-term memory | Long-term memory first | Big stories with many characters |
| [Databank](databank.md) | Parts of documents you upload | An embeddings provider, or a `#` mention | Reference material: rules, notes, transcripts |
| [Lorebook](../world-books/index.md) | Short notes you write, used when a keyword comes up | Nothing extra | Facts about your world |

Summary, long-term memory and Memory Cortex all remember *this chat*. Databank and Lorebook hold things *you* wrote or collected, and can be used in many chats.

---

## <span class="lv-num">1</span> Make a summary

Open a chat that has a few messages. Open the drawer and click the **Summary** tab. Click **Generate** (the play button).

![The Summary tab with a story summary in the box and the Generate button circled](../assets/guides/chatting/summary-generate.webp)

The AI writes a short summary of the chat so far. Read it, fix anything it got wrong, and click **Save** (the disk button).

!!! success "You're done when"
    The tab says **Summary exists for this chat**. The **Default** preset already sends the summary to the AI, so there's nothing else to switch on.

## <span class="lv-num">2</span> Keep it up to date

Under **Summarization Mode**, pick **Automatic**. Lumiverse then updates the summary every 10 messages. Pick **Manual** if you'd rather click **Generate** yourself.

Each update is one more request to your AI provider.

## <span class="lv-num">3</span> Add more when you need it

- The AI forgets details the summary leaves out? Add [long-term memory](memory.md).
- Lots of characters and places to keep straight? Add [Memory Cortex](memory-cortex.md) on top.
- Want the AI to look things up in your own notes? Use a [Databank](databank.md) or a [Lorebook](../world-books/index.md).

---

<details markdown>
<summary>How they fit into what the AI reads</summary>

The **Default** preset has a **Summaries** group with three blocks, all on:

| Block | What it adds |
|---|---|
| **Cortex** | Memory Cortex's people, places and story arcs, when Cortex is on |
| **Story Summary** | The saved summary (`{{loomSummary}}`) |
| **Chat Memories** | Old passages from long-term memory (`{{memories}}`) |

Each block is empty until its tool has something to give. Databank results go in just before the chat messages unless your preset says where. Lorebook entries go where their **Position** says (see [Positions & depth](../world-books/positions-and-depth.md)).

If you use another preset, check that it has these blocks. [Understanding presets](../presets/understanding-presets.md) shows how to look.

</details>

## Next

- [Summary](loom-summary.md): all the Summary settings.
- [Long-term memory](memory.md): set up recall of old passages.
