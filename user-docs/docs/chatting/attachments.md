---
title: Attachments
---

# Attachments

*New to chatting? Start with the guide: [Start a chat](starting-a-chat.md).*

You can send a picture, a sound clip, a video or a text file with your message. If your AI model can see pictures or hear audio, it can react to them.

---

## Send a file

1. Click **Attach file** (the paperclip) at the left of the message box, and pick a file.
2. The file appears as a small preview above the message box. Click its **×** to take it off.
3. Type a message if you like, and send.

![The message box with a picture waiting to be sent, a message typed in, and the paperclip button circled](../assets/guides/chatting/attach-file.webp)

You can also drag files onto the chat, or paste a picture (like a screenshot) into the message box.

!!! success "You're done when"
    Your message shows the file. Click a picture in the chat to see it full size.

!!! note "Not every model can see files"
    If your model can't read pictures, audio or video, the AI can't use the file, and the request may fail with an error. Your provider's model list says which models can.

---

## What you can send

| Type | Files |
|------|-------|
| **Pictures** | Any common picture format, like PNG, JPG, WebP or GIF |
| **Audio** | MP3, WAV, AAC, OGG, FLAC, AIFF |
| **Video** | MP4, MOV, WebM, AVI and other common formats |
| **Text files** | TXT, Markdown, CSV, JSON, HTML, YAML and similar |

Text files work differently: they don't go into the message. Lumiverse adds them to this chat's [Databank](databank.md), so the AI can look things up in them for the rest of the chat.

<details markdown>
<summary>How the AI receives files</summary>

Lumiverse sends pictures, audio and video to the AI together with the text of your message. It formats them the way each provider expects, so you don't need to set anything up.

On **OpenRouter**, pick a model whose input types include the kind of file you send (image, audio or video). Each model and the service behind it can have its own limits on format, size and length. See OpenRouter's guides for [images](https://openrouter.ai/docs/guides/overview/multimodal/image-understanding), [audio](https://openrouter.ai/docs/guides/overview/multimodal/audio) and [video](https://openrouter.ai/docs/guides/overview/multimodal/videos).

</details>

## Related
- [Speech-to-Text](speech-to-text.md): talk instead of typing.
- [Databank](databank.md): documents the AI can look things up in.
