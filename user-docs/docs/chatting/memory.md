---
title: Long-Term Memory
---

# Long-Term Memory

*New to memory? Start with the guide: [Keep long chats on track](which-memory.md).*

**Long-term memory** (also called **Chat Memory** or **LTM**) lets the AI look back through a long chat. Lumiverse stores the chat in small pieces called **chunks**. Before each reply, it finds the old chunks that best match what's happening now and gives them to the AI.

It needs an **embeddings provider**: a service that turns text into numbers, so Lumiverse can search by meaning. Many AI providers offer one, and it often costs a small amount per use.

New to memory? [Keep long chats on track](which-memory.md) compares the options. A [Summary](loom-summary.md) is easier to start with.

---

## Set it up

1. Open **Settings** (the gear icon) and choose **Embeddings**.
2. Tick **Enable embeddings**. Pick your **Provider**, then fill in **Embedding Model** and **API Key** (and **API URL**, if your provider needs one).
3. Click **Save Embedding Settings**, then **Test Embedding API**. The **Embedding setup** card at the top should reach 4 of 4.
4. Further down, tick **Vectorize chat messages (long-term memory)** and click **Save Embedding Settings** again.

![Settings, Embeddings, with Vectorize chat messages (long-term memory) ticked and circled](../assets/guides/chatting/vectorize-chat-messages.webp)

5. Open your chat. Click **Tools** (the wrench) in the message box and choose **Recompile Memories**. This stores the messages you already have. New messages are stored as you chat.

![The Tools menu open above the message box, with Recompile Memories circled](../assets/guides/chatting/recompile-memories.webp)

!!! success "You're done when"
    In the drawer's **Memory** tab, **Stats** shows **Memory chunks** with the same number **vectorized**. The **Default** preset already sends the memories to the AI.

!!! note "Short chats get no memories yet"
    The 20 newest messages are left out, because the AI already reads them. Recall starts once a chat is longer than that.

---

<details markdown>
<summary>Memory settings</summary>

The settings are in **Settings** → **Advanced** → **Long-Term Chat Memory**. They save by themselves.

**Memory Mode** sets how the chat is cut into chunks and how many recent messages are left out:

| Memory Mode | Chunk size (tokens) | Recent messages left out |
|---|---|---|
| **Conservative** | about 600 | 30 |
| **Balanced** (the default) | about 800 | 20 |
| **Aggressive** | about 1,000 | 15 |
| **Manual** | You set every value | You set it |

With **Manual**, the **Chunking** fields open up:

| Setting | What it does |
|---|---|
| **Target Tokens** / **Max Tokens** | The size a chunk aims for, and the most it can hold (800 and 1,600 by default) |
| **Overlap Tokens** | Text shared by neighboring chunks, so nothing is cut off mid-thought (120 by default) |
| **Max Messages / Chunk** | The most messages in one chunk. 0 means no limit. |
| **Time Gap Split (min)** | Starts a new chunk after a pause of this many minutes. 0 turns it off. |
| **Split on scene breaks** | Starts a new chunk at a scene break line: `---`, `***` or `===` (on by default) |

Under **Retrieval**:

| Setting | What it does |
|---|---|
| **Top-K Results** | How many old chunks the AI gets (4 by default) |
| **Exclusion Window** | How many recent messages are left out |
| **Maximum vector distance** | How close a match has to be. 0 (the default) means no limit. Lower numbers above 0 are stricter: a match at 0.35 passes a 0.6 limit, but one at 0.7 doesn't. |

Under **Query**, **Query Strategy** picks what is searched for: **Recent Messages** (the default), **Last User Message** or **Weighted Recent** (recent messages, with the newest counted twice). **Query Context Size** is how many recent messages go into the search (6 by default), and **Query Max Tokens** caps how much of their text is used. It doesn't change how much memory the AI gets.

Run **Recompile Memories** again after you change the chunk settings or the embedding model.

**Warm Long-Term Chat Memory when opening a chat** prepares memories as soon as you open a chat. It's off by default.

</details>

<details markdown>
<summary>Using your own preset</summary>

Memories reach the AI through the `{{memories}}` macro. The **Default** preset has it in the **Chat Memories** block. In your own preset, add a block before the chat history:

```text
{{memories}}
```

**Injection Strategy** (in the same settings) decides what happens without the macro:

| Strategy | What happens |
|---|---|
| **Macro only** (the default) | Memories go only where `{{memories}}` is |
| **Automatic fallback** | Without the macro, memories go just before the chat history |
| **Disabled** | Memories are never sent |

Other macros: `{{memoriesActive}}` is `yes` when there are memories, and `{{memoriesCount}}` gives how many. `{{memoriesRaw}}` gives the chunks without the header. `{{memories::2}}` limits the list to two. Full list: [Macros reference](../presets/macros-reference.md).

The **Formatting** section sets how memories look: **Header Template**, **Chunk Template** (supports `{{content}}`, `{{score}}`, `{{startIndex}}` and `{{endIndex}}`) and **Chunk Separator**. With plain long-term memory, `{{score}}` is the vector distance (lower is closer). With Memory Cortex, it's Cortex's ranking score (higher ranks first), so the two aren't comparable. A memory found without a vector search, such as a recent chunk used while vectors are still being made, has no score and shows `n/a`.

If [Memory Cortex](memory-cortex.md) is on, `{{memories}}` can also carry its people, places and arcs, and Cortex may add its section even with **Macro only**. See [Memory Cortex](memory-cortex.md#put-cortex-in-the-prompt).

</details>

<details markdown>
<summary>Troubleshooting</summary>

| Problem | What to check |
|---|---|
| No memories show up | **Vectorize chat messages** is ticked, the embedding test passes, and you ran **Recompile Memories**. The chat must also be longer than the left-out recent messages. |
| The first reply after opening a chat has no memories | Memories are prepared in the background. The next reply usually has them. |
| Memory chunks are not all vectorized | Wait a moment, or check the embedding test. Until they are, recall may fall back to recent chunks that aren't a real match. |
| You want to see what the AI got | Click **Extras** (the **⋯** button) in the message box and choose **Dry Run**. See [Check what the AI sees](../getting-started/check-what-the-ai-sees.md). |

Memory Cortex is optional. Long-term memory works with it off.

</details>

## Related
- [Memory Cortex](memory-cortex.md): track people, places and relationships on top.
