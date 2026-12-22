---
status: guide
title: Keep long chats on track
---

# Keep long chats on track

The AI can only read so much at once. In a long chat, the oldest messages drop out of what it reads, and it starts to forget things: a name, a promise, how the story began.

Lumiverse has a few tools that help it remember. In this guide you'll set up the simplest one, **Summary**, then see when the others are worth adding.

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

- The AI forgets details the summary leaves out? Add **Long-term memory**.
- Lots of characters and places to keep straight? Add **Memory Cortex** on top.
- Want the AI to look things up in your own notes? Use a **Databank** or a **Lorebook**.

Each one has its own page, listed below.

<div class="lv-track-done" hidden markdown>

!!! tip "You've finished the beginner track"
    You can now set up Lumiverse, chat with a character, and keep a long story on track. A few places to go from here:

    - [Try out popular presets](../presets/try-new-presets.md): use a writing style someone else shared.
    - [Tweak presets](../presets/tweak-presets.md): change the instructions a preset gives the AI.
    - [Write your own character](../characters/creating-characters.md): make one from scratch.
    - [Start a group chat](start-a-group-chat.md): put several characters in one story.
    - [Generate images](../image-generation/index.md): add pictures of the scene to your chats.
    - [Move over from SillyTavern](../data-portability/from-sillytavern.md): bring over your characters and chats.

</div>

---

## Next guide

[Tweak the visuals](../customization/make-it-yours.md)  
Change the colors, put a picture behind your chats and try chat bubbles.

!!! docs "Want the details?"
    - [Summary](loom-summary.md): every Summary setting, and where the summary goes in what the AI reads.
    - [Long-term memory](memory.md): recall old passages of a long chat.
    - [Memory Cortex](memory-cortex.md): track people, places and things across a big story.
    - [Databank](databank.md): documents the AI can look things up in.
    - [Embeddings](../settings/embeddings.md): the setting that Long-Term Memory and the Databank need to find text by meaning.
