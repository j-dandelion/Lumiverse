---
title: Embeddings
---

# Embeddings

*New to memory? Start with the guide: [Keep long chats on track](../chatting/which-memory.md).*

Embeddings let Lumiverse find text by **meaning**, not just exact words. They power two things:

- **Lorebook entries that match by meaning.** An entry about "the harbor" can fire when someone mentions "the docks".
- **Long-term chat memory.** Old moments from the chat can come back when they matter again.

You need an embedding provider for either. Many chat services also offer embeddings, so you may already have a key you can use.

---

## Connect a provider

1. Open **Settings → Embeddings**.
2. Turn on **Enable embeddings**.
3. Pick a **Provider** and an **Embedding Model**. `text-embedding-3-small` from OpenAI is a cheap, good start.
4. Paste your **API Key**. Fill in **API URL** only if the provider needs one.
5. Click **Save Embedding Settings**.

## Test it

Click **Test Embedding API**. A passing test also fills in the model's **Dimensions** for you.

The **Embedding setup** checklist at the top shows what's still missing.

!!! success "You're done when"
    The test passes and the checklist says **Ready**.

## Choose what to use it for

| Toggle | What it does |
|--------|--------------|
| **Vectorize world book entries** | Lets lorebook entries match by meaning. See [Lorebook](../world-books/index.md). |
| **Vectorize chat messages (long-term memory)** | Lets old messages come back later. See [Long-Term Memory](../chatting/memory.md). |
| **Vectorize attached chat documents (scaffold)** | Indexes documents in the [Databank](../chatting/databank.md). |

For chat memory, also choose **Recompile Memories** from the message box **Tools** menu once, so older messages get indexed.

---

## Providers

| Provider | Notes |
|----------|-------|
| **OpenAI Compatible** | Any service that speaks the OpenAI embeddings API, including local ones. |
| **OpenAI** | `text-embedding-3-small` is a good default. |
| **Mistral** | Uses `mistral-embed` by default. |
| **Cohere** | Uses `embed-v4.0` by default. |
| **OpenRouter** | Many models with one key. |
| **ElectronHub** | Many models with one key. |
| **BananaBread** | A local embedding server. Default address `http://localhost:8008/v1/embeddings`. |
| **Nano-GPT** | Pay per use. |
| **NVIDIA NIM** | NVIDIA's hosted or self-hosted models, including Nemotron 3 and 3.5 Embed 1B. For NVIDIA Build, use the API URL `https://integrate.api.nvidia.com/v1/embeddings` and the model `nvidia/nemotron-3.5-embed-1b`. |

Extensions can add more providers.

Using an external Milvus database? See [Milvus maintenance](milvus-maintenance.md).

!!! warning "Changing models means reindexing"
    Different models make vectors of different sizes, and they can't be mixed. If you switch model, rebuild your indexes afterward. In a lorebook, that's **Reindex vector search** in **Book settings**.

---

## Fine tuning

You don't need these to get started.

<details markdown>
<summary>Lorebook presets</summary>

Under **Lorebook indexing and retrieval**, a row of presets sets the chunk and retrieval numbers for you:

| Preset | Good for |
|--------|----------|
| **Lean** | Small lorebooks, lighter storage. |
| **Balanced** | Most people. Recommended. |
| **Deep** | Big, dense reference books. |
| **Custom** | Set the numbers yourself. Changing any value switches to Custom. |

The numbers are **Retrieved Entries**, **Chunk Target Tokens**, **Chunk Max Tokens**, **Chunk Overlap Tokens** and **Stored Chunks Per Entry**. They save on their own.

</details>

<details markdown>
<summary>Matching strictness</summary>

- **Maximum vector distance:** how close a match must be. Smaller is stricter. **0** turns the filter off.
- **World Book Rerank Cutoff:** a minimum score for lorebook matches after adjustments. **0** turns it off.
- **Hybrid Weight Mode:** how to mix keyword and meaning matches. **Keyword First** favors exact words, **Balanced** weighs both (recommended), and **Vector First** favors meaning and fills the rest with keyword matches. Even with **Vector First**, Constant entries, **Min Priority Threshold** and entry groups still work as usual.

</details>

<details markdown>
<summary>Chat memory</summary>

**Memory Retrieval Mode** (**Conservative**, **Balanced** or **Aggressive**) and **Preferred Context Size (messages)** (6 by default, up to 64) are older versions of settings that now live in **Settings → Advanced → Long-Term Chat Memory**, as **Memory Mode** and **Query Context Size**. Lumiverse only uses the ones here until you change something there. After that, the Advanced settings win. See [Long-Term Memory](../chatting/memory.md).

Basic chat memory doesn't need Memory Cortex turned on.

</details>

<details markdown>
<summary>Requests</summary>

- **Embedding Batch Size:** how many pieces are sent per request while indexing, from 1 to 200 (50 by default).
- **Request Timeout (seconds):** how long to wait for the provider, up to 300 (120 by default). **0** means wait forever. Raise it for slow local models.
- **Dimensions (optional)** and **Send dimensions to provider:** some providers need the vector size sent with each request, and others refuse it. Leave the defaults unless the test fails.

</details>

## Related
- [Keep long chats on track](../chatting/which-memory.md)
- [Lorebook](../world-books/index.md)
