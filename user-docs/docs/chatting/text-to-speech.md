---
title: Text-to-Speech
---

# Text-to-Speech

*New to chatting? Start with the guide: [Start a chat](starting-a-chat.md).*

Text-to-speech reads replies out loud. You can play any message yourself, or have every new reply play as soon as it's written.

You need a TTS connection first. That's an account with a voice service, or a voice server you run yourself.

---

## Add a TTS connection

1. Open the **Connect** tab in the drawer and find **Text-to-Speech**.
2. Click **New TTS Connection**.
3. Pick a **Provider** and enter its **API Key**. Leave **API URL** empty unless you run your own server.
4. Choose a **Model** and a **Voice**. The refresh buttons load the lists from the provider.
5. Click **Create**.

## Turn it on

1. Open **Settings → Voice**.
2. Under **Text-to-Speech**, turn on **Enable text-to-speech**.
3. Pick your connection under **Connection**. If you leave it empty, Lumiverse uses the connection marked as default (the star in the **Connect** tab).
4. Click **Test** to hear a short sample.

!!! success "You're done when"
    The **Test** button speaks a sample sentence.

## Play a reply

- **One message:** use **Play with TTS** on the message.
- **Every reply:** turn on **Auto-play responses** in **Settings → Voice**.

If nothing plays right after you reload the page, click anywhere in the chat once. Some browsers block sound until you do.

---

## Speed and volume

| Setting | Default | Range |
|---------|---------|-------|
| **Speed** | 1.0x | 0.5 to 2.0x |
| **Volume** | 80% | 0 to 100% |

---

## What gets read

Roleplay replies mix talking, narration and thoughts. **Speech Detection** in **Settings → Voice** decides what happens to each kind of text:

| Text | Choices | Default |
|------|---------|---------|
| **Asterisked text** (`*like this*`) | Skip, Read as Narration, Read as Thoughts (character voice) | Skip |
| **Quoted text** (`"like this"`) | Read as Speech, Read as Narration, Skip | Read as Speech |
| **Undecorated text** (plain text) | Read as Narration, Read as Speech, Skip | Read as Narration |

Skipped text is never sent to the voice service, so you don't pay for it. A stray `*` or `"` with no partner is read as plain text.

### A separate narrator

Under **Narration**, turn on **Use a separate narrator voice** and pick a **Narrator** to read narration in a different voice. **Use a separate narrator speed** gives narration its own pace.

### Tags in replies

Some presets wrap text in their own tags, like `<copper:whisper>"Keep quiet."</copper>`. By default those blocks are skipped.

- **Custom spoken tags**: add a tag name, like `copper`, to read what's inside it. One name covers all its variants, like `copper:whisper`.
- **Ignored tags**: add a tag name, like `internal_states`, to never read that block, even if it's in square brackets like `[[internal_states]]`. Handy for status trackers. A name also covers `[name]` and `<name>` blocks.

HTML comments (`<!-- like this -->`) are never read out.

**Copy all** copies your list so you can paste it back later.

!!! note "Extensions with their own voice"
    **Enable text-to-speech** only controls reading the chat. Extensions that talk on their own need the **Media** permission and use their own speech setting. They still use your voice connections, volume and speed.

---

## Providers

Lumiverse has these built in. [Extensions](../extensions/index.md) can add more.

| Provider | Needs a key | Notes |
|----------|-------------|-------|
| **OpenAI TTS** | Yes | Built-in voices like Alloy and Nova. |
| **OpenRouter TTS** | Yes | Your OpenRouter key. |
| **ElevenLabs** | Yes | Uses the voices in your ElevenLabs account, or any voice from its **Voice Library** (paid ElevenLabs plan). |
| **Google AI Studio TTS** | Yes | Same key as a Gemini connection. |
| **Google Vertex TTS** | Service account file | Same as a Vertex connection. |
| **Cartesia** | Yes | Voices from your Cartesia account. |
| **Fish Audio** | Yes | Your own voice models or the public library. |
| **Kokoro TTS** | No | A free voice server you run yourself. Also works with other OpenAI-compatible voice servers. |
| **OpenVox TTS** | No | Runs on your own computer. |
| **Qwen3-TTS Server** | No | Runs on your own computer. |

<details markdown>
<summary>OpenAI TTS</summary>

- **API key:** Required.
- **Default URL:** `https://api.openai.com/v1`. Override to use a proxy.
- **Voices:** Built-in (Alloy, Ash, Ballad, Cedar, Coral, Echo, Fable, Marin, Nova, Onyx, Sage, Shimmer, Verse).
- **Models:** Fetched live from your account.
- **Parameters:** `speed` (0.25 – 4.0) and `instructions` (style guidance, e.g. _"Speak warmly with a slight British accent"_ — only honored by `gpt-4o-mini-tts`).
- **Streaming:** Supported. Lumiverse buffers the stream and plays it as a single clip.
- **Output formats:** MP3, Opus, AAC, FLAC, WAV, PCM (default: MP3).

</details>

<details markdown>
<summary>OpenRouter TTS</summary>

- **API key:** Required — your OpenRouter API key.
- **Default URL:** `https://openrouter.ai/api/v1`.
- **Models:** Fetched live using OpenRouter's speech-output filter.
- **Voices:** Model-specific; choose a listed voice or enter the model's voice ID.
- **Speech style:** Gemini 3.8 Flash and Flash Lite TTS default to casual, relaxed conversation with natural pacing and understated expression. Edit **Speech style** to adjust delivery, or clear it to use the voice's usual delivery. OpenRouter receives this separately from the transcript as `instructions`.
- **Output formats:** Gemini models automatically request PCM, even when MP3 is configured. Lumiverse wraps the PCM as WAV for browser playback. Other models default to MP3 and also support PCM.
- **Streaming:** Supported. PCM responses are buffered and receive one WAV header before playback.

</details>

<details markdown>
<summary>ElevenLabs</summary>

- **API key:** Required (sent as `xi-api-key`).
- **Default URL:** `https://api.elevenlabs.io`.
- **Voices:** Fetched live from your ElevenLabs account, including any custom voices you've created. Click **Voice Library** in the connection form or any ElevenLabs voice picker to browse community voices in a modal. Search, filter by language or gender, sort, preview a voice, then click **Use voice**. Library voices can be used directly without saving them to your ElevenLabs account. API use requires a paid ElevenLabs plan; voices with a credit multiplier show it beside their name. See [ElevenLabs' Voice Library guide](https://elevenlabs.io/docs/eleven-creative/voices/voice-library).
- **Models:** Eleven v3 (Most Expressive), Eleven Multilingual v2, Eleven Flash v2.5 (Low Latency).
- **Parameters:**

    | Field | Default | Range |
    |-------|---------|-------|
    | `stability` | 0.5 | 0 – 1. Higher = more consistent, lower = more expressive. |
    | `similarity_boost` | 0.75 | 0 – 1. How closely the synth matches the original voice clone. |
    | `style` | 0 | 0 – 1. Amplifies voice style; available in Advanced. |
    | `speed` | 1.0 | 0.7 – 1.2 (ElevenLabs caps narrower than OpenAI). |
    | `use_speaker_boost` | On | Enhances clarity. |
    | `language_code` | (auto) | Force a language code (`en`, `ja`, `de`, …) or leave blank for auto-detect. |
    | `output_format` | `mp3_44100_128` | Wide list including MP3 22–192 kbps, PCM 16–44 kHz, and µ-law 8 kHz. |

- **Streaming:** Supported.

</details>

<details markdown>
<summary>Google AI Studio TTS</summary>

- **API key:** Required — plain API key, same as the Gemini text connection.
- **Default URL:** `https://generativelanguage.googleapis.com`.
- **Voices:** 30 mapped prebuilt voices (e.g. Kore, Charon, Puck, Zephyr, Fenrir, Leda), each with gender labels.
- **Models:** Fetched live and filtered to TTS/speech models, with a static fallback including Gemini 3.8 Flash, Gemini 3.8 Flash Lite, Gemini 3.1 Flash Preview, and Gemini 2.5 Pro Preview TTS when the API is unreachable.
- **Speech style:** Gemini 3.8 models default to casual, relaxed conversation with natural pacing and understated expression. Edit **Speech style** to adjust delivery, or clear it to use the voice's usual delivery. The guidance is sent in `speech_metadata.style`, separately from the transcript and inline vocal cues. Earlier models do not receive this metadata.
- **Parameters:** `speech_style` (Gemini 3.8 delivery guidance), `language_code` (optional BCP-47 code), and `temperature` (voice variation).
- **Output format:** WAV. Native WAV output is preserved; raw PCM is wrapped for browser playback.
- **Streaming:** Supported.

</details>

<details markdown>
<summary>Google Vertex TTS</summary>

- **Credentials:** Required — upload your Google Cloud service account key JSON file (or paste it), same as the Vertex text connection.
- **Region:** Choose your Google Cloud region (e.g. `us-central1` or `global`), matching the Vertex text connection profile.
- **Voices:** Same 30 mapped prebuilt voices as AI Studio TTS.
- **Models:** Same live-filtered TTS list with static fallback.
- **Parameters:** Same as AI Studio TTS.
- **Output format:** WAV.
- **Streaming:** Supported.

</details>

<details markdown>
<summary>Kokoro TTS (self-hosted)</summary>

- **API key:** Not required — Kokoro is a local server.
- **Default URL:** `http://localhost:8880/v1`. Point at wherever you've run Kokoro-FastAPI (or any compatible server).
- **Voices:** Built-in catalog of 50+ voices across American/British English, Japanese, Mandarin, Spanish, French, Hindi, Italian, and Brazilian Portuguese. Voice IDs use a `language+gender` prefix (`af_` American Female, `bm_` British Male, `jf_` Japanese Female, etc.).
- **Models:** Static — Kokoro ships a single model id (`kokoro`).
- **Parameters:** `speed` (0.5 – 2.0).
- **Streaming:** Supported.
- **Output formats:** MP3, Opus, WAV, FLAC.

!!! tip "Kokoro is OpenAI-compatible"
    Kokoro inherits Lumiverse's OpenAI-compatible TTS plumbing, so any other OpenAI-compatible TTS server you have running can be reached by creating a Kokoro connection and pointing the API URL at it.

</details>

<details markdown>
<summary>OpenVox TTS (self-hosted)</summary>

- **API key:** Not required — OpenVox runs locally.
- **Default URL:** `http://127.0.0.1:8000/v1`.
- **Models:** Fetched from OpenVox with `GET /models`.
- **Voices:** Fetched after a model is selected from `GET /models/{model}/voices`.
- **Language:** Defaults to English (`en`) for synthesis.
- **Output format:** WAV.
- **Streaming:** Lumiverse currently uses OpenVox's buffered speech response.

</details>

<details markdown>
<summary>Fish Audio</summary>

- **API key:** Required — your Fish Audio API key (`Bearer` token).
- **Default URL:** `https://api.fish.audio`.
- **Models:** Static list including `s2.1-pro` (Recommended), `s2.1-pro-free` (Zero-cost tier), `s2-pro`, `s1`, and `drama-3-preview`.
- **Voices:** Fetched dynamically from your account's created voice models (`GET /model?self=true`), falling back to public library models. You can also paste any voice ID directly into the voice field as a reference voice.
- **Settings:** The connection form groups voice and delivery, sampling, audio output, advanced generation, and pronunciation settings. It uses sliders, inputs, selects, and toggles; untouched settings use Fish's defaults.
- **Delivery:** Optional plain-language voice direction for S2/Drama, speed (0.5 – 2.0×), volume in dB, and S2 loudness normalization. A saved Fish connection speed takes precedence over the global speed; a character/narrator speed override takes precedence over both.
- **Sampling and generation:** Temperature, top-p, repetition penalty, chunk lengths, maximum audio tokens, previous-chunk context, early stopping, text normalization, and optional quality guard.
- **Output:** MP3, WAV, and Opus for app playback, with format-specific sample rates and bitrates. Raw PCM remains available through the API for external playback. Latency can be normal, balanced, or low; Fish audio is buffered before playback in the app.
- **Pronunciation:** Supply a published Fish dictionary ID and its explicit version ID to apply recurring name/term pronunciations.
- **Inline directions:** S2/Drama square-bracket directions stay with the following spoken text. Drama also preserves paired delivery tags such as `<whisper>…</whisper>` and experimental language tags through speech/narration parsing. Other voices retain the enclosed words while removing unsupported wrappers.
- **Streaming:** Supported.

</details>

---

## If something goes wrong

| Problem | Try this |
|---------|----------|
| **Test** says "Select a TTS connection first" | Pick a connection under **Connection** in **Settings → Voice**, or mark one as the default in the **Connect** tab. |
| "TTS error 401" | The API key is missing or wrong. Edit the connection. |
| Auto-play runs but you hear nothing | Check the **Volume** slider, your device volume, and whether the browser muted the tab. |
| Kokoro gives a 5xx error | Your Kokoro server isn't running, or the API URL is wrong. |
| The ElevenLabs voice list is empty | Make sure your ElevenLabs account has at least one voice, then refresh the **Voice** list. |
| OpenAI ignores your style instructions | Only `gpt-4o-mini-tts` follows them. |

## Related
- [Speech-to-Text](speech-to-text.md)
