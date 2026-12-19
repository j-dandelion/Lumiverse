---
title: Memory Cortex
---

# Memory Cortex

**Memory Cortex** builds on [long-term memory](memory.md). As you chat, it keeps track of the people, places and things in your story, how they relate, and which moments matter most. It uses that to pick better memories, and it can tell the AI who's who.

It's optional, and long-term memory works without it. It suits long stories with many characters. Not sure you need it? See [Which memory should I use?](which-memory.md)

---

## Turn it on

1. Set up [long-term memory](memory.md) first.
2. Open **Settings** (the gear icon) and choose **Memory Cortex**. Tick **Enable Memory Cortex**.
3. Under **Mode**, keep **Simple**, or pick **Standard** for relationships and story arcs too.
4. Open your chat. Click **Tools** (the wrench) in the message box and choose **Recompile Memories**.

!!! success "You're done when"
    In the drawer's **Memory** tab, **Stats** shows **Memory Cortex for this chat** switched on, and **Entities** counts what it found.

![The Memory tab's Stats view, with Memory Cortex for this chat switched on, 8 memory chunks and 6 entities](../assets/guides/chatting/memory-stats.webp)

The **Default** preset already sends Cortex's notes to the AI. You don't need a second AI model: by default, Cortex finds names and important moments with fast built-in rules, at no cost.

## The modes

| Mode | What it does |
|---|---|
| **Simple** (the default) | Tracks people, places and things, and scores how important each moment is |
| **Standard** | Adds relationships, emotional recall and story-arc summaries |
| **Advanced** | Keeps your current settings and shows every control |

## The Memory tab

Open the drawer and click **Memory** to see what Cortex knows about this chat:

| View | What it shows |
|---|---|
| **Entities** | The people, places and things it found. Click one to edit or remove it. Your edits are kept when memories are rebuilt. |
| **Colors** | Text colors from the chat and who uses them |
| **Stats** | Counts of chunks, entities, relations and summaries, and the **Memory Cortex for this chat** switch |
| **Links** | Memory shared from other chats (see [Vaults & Interlinks](#vaults-interlinks)) |

The built-in rules make mistakes, like treating a common word as a name. Fix or remove those under **Entities**.

To turn Cortex off for one chat only, use the switch under **Stats**.

---

### Character Colors

Cortex reads colors from `<font color="...">` and `<span style="color: ...">` markup. Following the roleplay formatting convention, `*...*`, `_..._`, `<i>`, `<em>` and configured thought delimiters identify the **thought/italic channel**, including when they wrap the color tag. Quotes inside that channel remain thoughts. Other quoted text is speech, and plain descriptive text is narration. Italics indicate formatting; they do not prove a character's mental state.

For example, both `<font color="#abc">*"I should leave."*</font>` and `*<font color="#abc">"I should leave."</font>*` produce thought color `#aabbcc`. A character can use the same color for both speech and thoughts; Cortex keeps those usages separately. `{{characterColors}}` supplies speech and thought guidance. Narration remains visible in the Colors tab.

Ownership uses local attribution and message context. A name addressed inside dialogue is not automatically the speaker, and a shared color does not uniquely identify a character. With candidate review enabled, the reviewer must approve each color, usage and owner claim independently. Unsupported colors and usage types are discarded, and heuristic plus sidecar detections count as one observation per color/owner/usage in a chunk.

A standalone first-person thought continues its message's established first-person viewpoint, including sentences beginning with “My.” Other characters mentioned elsewhere in the message do not remove that evidence. Explicit attribution to another thinker takes precedence. Colors for newly extracted characters are eligible after their identity and color claim pass review.

After updating from older color detection behavior, rebuild Cortex for an existing chat to replace its old color attributions. Warmup also detects the changed rules when enabled.

### Relationship References

AI extraction resolves relationship endpoints from names, message prefixes, aliases and unambiguous pronouns. It requires evidence for the connection; sharing a scene or a room alone does not establish a partnership. Known endpoints omitted from the entity extraction list can still be proposed for review. Rejected or deferred endpoints cannot acquire new relationships, and new aliases redirect endpoints only after approval when review is enabled.

The **lover** type includes supported love interests, romantic affection, courtship and established partners. Its label records the supported scope, such as “romantic interest”; it does not imply marriage, exclusivity, sex or reciprocal feelings. A confession or clearly romantic action can establish a connection before a formal partnership. Room-sharing alone cannot.

Cortex also proposes relationships from clear first-person romantic statements and actions, such as “I have a crush on you” or “I kissed you,” even when AI extraction returns an empty relationship list. Stored message roles and current message prefixes identify the participants. Ambiguous group addressees, negated/hypothetical statements and third-party dialogue do not qualify for this extra detection. With candidate review enabled, these proposals still require approval at the configured confidence threshold.

Directed types describe the source's role relative to the target: a parent points to their child, a mentor to their student, and a subordinate to the superior they serve. Heuristic extraction remains limited to supported text patterns; Decision review judges supplied candidates. Arbitration logs show relationship extraction, proposal and approval counts to distinguish missing detections from rejected or deferred proposals.

## Vaults & Interlinks

You can share Cortex memory between chats from **Memory** → **Links**:

- A **vault** is a frozen copy of a chat's memory. Make one with **Create Vault**, for example when a campaign ends. Your saved vaults are listed under **Your Vaults**.
- An **interlink** shares memory live with another chat. It can work one way or both ways (**Bidirectional**).

To use one, click **Add Link**, choose **Vault** or **Interlink**, then pick the vault or chat.

---

<details markdown>
<summary>Using a second AI model (AI-assisted analysis)</summary>

Under **AI-assisted analysis**, you can pick a **Connection** to a chat model. Cortex then asks that model to find names, facts and relationships and to write memory summaries. It's more accurate than the built-in rules, but each request costs time and usually money. **None (heuristic only)** keeps the free built-in rules.

This model is separate from your embeddings provider. Settings you may see:

| Setting | What it does |
|---|---|
| **Entity extraction** / **Importance scoring** | **Heuristic (free)**, **AI-assisted** or **Off** |
| **AI-written memory summaries** | Let the model write scene and arc summaries |
| **Chunks per request**, **Parallel requests**, **RPM limit** | How much it sends at once and how fast. An **RPM limit** of 0 means no limit. |
| **Max output tokens** | Room for the model's answer. Raise it if answers get cut off. |
| **Sidecar timeout (seconds)** | How long to wait for an answer |
| **On sidecar failure** | **Fall back to heuristic**, or **AI Only — skip chunk, retry on warmup** |

After choosing a connection, check these settings: picking one can switch some of them to **AI-assisted**.

</details>

<details markdown>
<summary>More settings</summary>

- **Warm Memory Cortex when opening a chat** prepares Cortex as soon as you open a chat. It's off by default; **Recompile Memories** works either way.
- **How memories appear in the story** sets the writing style of Cortex's notes: **Narrative (default)**, **Attributed**, **Structured** or **Minimal**. **Use Long-Term Chat Memory formatting** keeps the templates from long-term memory for plain memories.
- **Whitelist** keeps words that look common but are names in your story (like "The Pale"). **Scaffold tags** removes things like status panels before Cortex reads a message.
- **Current chat stats** shows this chat's numbers, and **Rebuild** redoes Cortex for the open chat.
- In **Advanced** mode, **Advanced settings** opens the rest: retrieval weights, **Context token budget**, **Memory decay**, **Consolidation** and **Entity extraction filters**.

</details>

## Put Cortex in the prompt

The **Default** preset has a **Cortex** block that adds Cortex's notes when Cortex is active, and a **Chat Memories** block with `{{memories}}`. With Cortex on, `{{memories}}` can carry Cortex's notes too.

<details markdown>
<summary>Cortex macros for your own preset</summary>

| Macro | Gives |
|---|---|
| `{{memories}}` | Memories, plus Cortex's notes when it has them |
| `{{entities}}` | Notes on the people, places and things in play. `{{entities::3}}` limits it to three. |
| `{{entityFacts::Name}}` | Facts about one of them |
| `{{relationships}}` | How they relate |
| `{{arc}}` | Cortex's story-arc summary (not the [Summary](loom-summary.md) tab's text) |
| `{{memorySalience}}` | The single most important memory |
| `{{characterColors}}` | Who uses which text color |
| `{{cortexActive}}` | `yes` when this reply has Cortex notes, otherwise `no` |
| `{{entityCount}}` | How many entities are in this reply's notes |

The Default preset's **Cortex** block looks like this:

```text
{{if {{cortexActive}} = yes}}
{{entities}}
{{relationships}}
{{arc}}
{{memorySalience}}
{{/if}}
```

If no block uses a Cortex or memory macro, Cortex adds its notes just before the chat history by itself, even when long-term memory's **Injection Strategy** is **Macro only**. Using `{{memories}}` together with single macros can repeat the same notes.

To see what the AI received, click **Extras** (the **⋯** button) in the message box and choose **Dry Run**.

</details>

<details markdown>
<summary>Troubleshooting</summary>

| Problem | What to check |
|---|---|
| `{{cortexActive}}` says `no` | Cortex is on in **Settings** and for this chat (**Memory** → **Stats**). Run **Recompile Memories** and wait a moment. Right after opening a chat, plain long-term memory may be used while Cortex gets ready. |
| Entities exist but `{{entities}}` is empty | It only lists the ones that matter to this reply. |
| `{{arc}}` is empty | Arcs need **Standard** mode (or arcs turned on in **Advanced**) and a long chat. |
| Everything still looks rule-based after adding a model | Check **Entity extraction** and **Importance scoring**, the connection, and **On sidecar failure**. |
| No old memories at all | Check [long-term memory](memory.md) first. |

</details>

## Next

- [Databank](databank.md): let the AI look things up in your own documents.
