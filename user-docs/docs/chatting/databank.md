---
title: Databank
---

# Databank

*New to memory? Start with the guide: [Keep long chats on track](which-memory.md).*

A **databank** is a folder of documents the AI can look things up in: worldbuilding notes, rulebooks, transcripts, backstories. Lumiverse cuts each document into small pieces. Before each reply, it finds the pieces that match what's being said and gives them to the AI.

You can also pull in a whole document on purpose by typing `#` and its name in your message.

Not sure whether you want a databank or a lorebook? See [Keep long chats on track](which-memory.md)

---

## Add your first document

1. Open the drawer and click the **Data** tab.
2. Pick where the databank should work: **Global** (every chat), **Character** (chats with the open character) or **Chat** (this chat only).
3. Click **+** (**Create databank**). Change its **Name** if you like.
4. Click **Drop files here or click to browse** and pick a file, or drop files on it.

![The Databank tab with a databank called Harbor notes, the file drop area circled, and one document marked ready](../assets/guides/chatting/databank-upload.webp)

!!! success "You're done when"
    The document shows **ready** in the list. Type `#` in the message box to find it by name.

A new document shows **pending**, then **processing**, then **ready**. If it shows **error**, check that the file type is supported and that the embedding test passes, then open it and click **Reprocess document**.

Automatic look-up needs [embeddings](../settings/embeddings.md) set up, like [long-term memory](memory.md). Without them, `#` mentions still work.

You can also paste a web address into **Paste a URL to scrape...** to add a web page as a document.

---

## Which files work

`.txt`, `.md`, `.markdown`, `.csv`, `.tsv`, `.json`, `.xml`, `.html`, `.htm`, `.yaml`, `.yml`, `.log`, `.rst` and `.rtf`, up to 10 MB each.

PDF, Word and EPUB files don't work. Save them as plain text or Markdown first.

!!! tip "Use headings"
    Splitting a long document with Markdown headings (`## A heading`) gives cleaner pieces and better matches.

## `#` mentions

Each document gets a short name from its file name: `Harbor Notes.md` becomes `#harbor-notes`. Type `#` in the message box and pick a document from the list.

The whole document is then sent with that message, and the `#name` itself is taken out. Use it when the AI *must* see a document. Long documents take up a lot of room in what the AI reads.

Renaming a document changes its `#` name.

## Where a databank works

| Scope | Works in |
|---|---|
| **Global** | Every chat |
| **Character** | Every chat with that character |
| **Chat** | One chat |

A chat uses all its databanks at once. At the top of the **Data** tab, **Attach** adds another databank to the open character or this chat. Switch a databank to **Disabled** to stop using it without deleting it.

Text files you attach to a message go into this chat's databank by themselves (see [Attachments](attachments.md)).

---

<details markdown>
<summary>Managing documents</summary>

- Click a document's name to rename it.
- Open a document to edit its text. **Save and reprocess** stores the change.
- **Reprocess document** redoes one document. **Reprocess All** redoes the whole databank.
- **Delete document** removes it.
- **Fuse another databank into this one** moves all documents from another databank into this one and deletes the other. Duplicates are skipped. Characters and chats that used the other databank now use this one, and the moved documents take on this databank's scope. Nothing needs re-indexing.

**Databank Retrieval** sets the piece size (**Chunk Target Tokens**, **Chunk Max Tokens**, **Chunk Overlap Tokens**) and how many pieces the AI gets (**Retrieved Chunks**, 4 by default). These apply to every databank. Click **Reprocess All** after changing the piece size.

</details>

<details markdown>
<summary>Using your own preset</summary>

Databank pieces go in just before the chat history by themselves. To put them somewhere else, use a macro in a preset block:

| Macro | Gives |
|---|---|
| `{{databank}}` | The matching pieces, with a heading |
| `{{databankRaw}}` | The same pieces without the heading |
| `{{databankActive}}` | `yes` when there are pieces, otherwise `no` |
| `{{databankCount}}` | How many pieces were found |

The macro only decides *where* the pieces go. To stop sending them, switch the databank to **Disabled**.

```text
{{if {{databankActive}} = yes}}
Relevant notes:
{{databankRaw}}
{{/if}}
```

</details>

## Related
- [Lorebook](../world-books/index.md): short notes that come up when a keyword is used.
