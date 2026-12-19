---
title: Speech-to-Text
---

# Speech-to-Text

Speech-to-text lets you talk instead of type. Click the microphone in the message box, speak, and your words become a message.

---

## Pick a provider

Open **Settings → Voice**. Under **Speech-to-Text**, choose a **Provider**:

| Provider | Good for |
|----------|----------|
| **Web Speech API** | Quick dictation built into your browser. Chrome and Edge work best. Shows **(Unavailable)** if your browser can't do it. |
| **Whistle (on this device)** | Private dictation with no API key. Audio stays on your device. |
| **STT Connection** | Whisper or another OpenAI-compatible transcription service. Needs a connection with an API key. |

### Set up an STT connection

1. Open the **Connect** tab in the drawer and find **Speech-to-Text**.
2. Click **New STT Connection**.
3. Fill in **Name**, **Provider**, **API Key** and **Model** (for example `gpt-4o-transcribe` or `whisper-1`). Leave **API URL** empty to use the provider's usual address.
4. Click **Create**.
5. Back in **Settings → Voice**, pick that connection.

Extensions can add more choices to the connection form's **Provider** list. See [Extensions](../extensions/index.md).

<details markdown>
<summary>More about Whistle</summary>

- There's nothing to install or sign up for. Lumiverse downloads about 18 MB of files from your own Lumiverse server the first time and keeps them on the device.
- You can start talking as soon as the mic shows **Recording**, even while Whistle is still preparing. The first transcript may take a little longer.
- It understands English, German, French, Spanish, Italian, Dutch and Polish. Pick one, or **Detect automatically**.
- It gives you the whole transcript when you finish, not word by word.
- It needs HTTPS or localhost, a microphone, and a modern browser. If it's greyed out, the Voice tab says what's missing. **Try again** retries a failed download.
- In Lumiverse Desktop, allow the microphone when asked. An older desktop app may need updating and a full restart.

</details>

---

## Dictate a message

1. Open a chat.
2. Click **Start speech-to-text** (the microphone) in the message box.
3. Speak.
4. Click the microphone again to finish.

The text is queued as your message. To send it right away and get a reply, end with the words **send message**.

!!! example
    Saying "I gently open the door send message" sends "I gently open the door".

!!! success "You're done when"
    Your spoken words show up in the chat.

---

## Voice settings

| Setting | What it does |
|---------|--------------|
| **Language** | The language you'll speak. |
| **Continuous recognition** | Keeps listening through pauses instead of stopping at the first one. |
| **Show interim results** | Shows words as you speak. Web Speech only. |
| **Auto-submit after silence** | Stops recording on its own after you pause for a while. Good when your messages get cut off. Leave it off if you pause a lot while thinking. |
| **Show mic button in input bar** | Shows or hides the microphone in the message box. |

---

## Spoken commands

Say these words to add punctuation:

| Say | You get |
|-----|---------|
| "quote start", "quote end", "open quote", "close quote" | `"` |
| "single quote", "apostrophe" | `'` |
| "thought start", "begin thought", "thought end", "end thought" | `*` (or `**` for a thought inside a thought) |
| "asterisk" | `*` |
| "em dash" | `—` |
| "send message" (at the very end) | Sends the message now |

Opening and closing markers attach directly to their contents. Paired `single quote` or `asterisk` commands also attach correctly. Use `apostrophe` for contractions or possessives, such as `it apostrophe s` → `it's` and `James apostrophe book` → `James' book`.

Formatting commands tolerate capitalization, plurals, punctuation between command words, and small transcription errors in words such as `quote`, `thought`, and `asterisk`. For example, `open qoute`, `thoughts start`, and `M dash` are recognized. Action words such as `start`, `end`, `open`, and `close` must still match; this avoids turning ordinary prose such as `thought stars` into formatting. Commands can span recognition results during continuous dictation.

Punctuation after an opening command is ignored. Sentence punctuation after a closing command is placed inside the closing marker, unless the contents already end with sentence punctuation. Other text keeps its punctuation and line breaks.

!!! example
    "thought start I should be careful thought end" becomes `*I should be careful*`.

    Saying `asterisk I open the door asterisk. Open quote Hello close quote.` becomes `*I open the door.* "Hello."`.

---

## If something goes wrong

| Problem | Try this |
|---------|----------|
| The mic button does nothing | Allow the microphone in your browser, and check the provider in **Settings → Voice**. |
| "Select an STT connection in Voice settings first" | Pick a connection under **Speech-to-Text** in **Settings → Voice**. |
| Web Speech is unavailable | Use Whistle or an STT connection, or try Chrome or Edge. |
| Whistle picks the wrong language | Choose your language instead of **Detect automatically**. |
| Whisper fails | Check the connection's API key, API URL and model. |
| Recording stops too soon | Turn on **Auto-submit after silence**, or wait a second before you click the mic. |
| Recording never stops | Move closer to the mic, reduce background noise, or click the mic to stop. |

## Next

- [Text-to-Speech](text-to-speech.md)
