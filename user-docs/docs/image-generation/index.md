---
status: guide
title: Image Generation
---

# Image Generation

Lumiverse can make pictures for your chats: a background that changes with the scene, an image in the chat, or a picture you describe yourself. It uses a separate **image generation connection**, like ComfyUI on your own computer or an online service like NovelAI or OpenAI.

!!! tip "You don't need it to chat"
    Image generation is optional and off until you turn it on. Online image services usually cost money per picture.

---

## <span class="lv-num">1</span> Add an image connection

Open the **Connect** tab, scroll down to **Image Generation** and click **New Image Gen Connection**. [Setup & providers](setup.md) walks you through it.

## <span class="lv-num">2</span> Turn it on

Open a chat, then open the **ImgGen** tab. Tick **Enable Image Generation**.

![The Image Gen tab with the Enable Image Generation switch circled](../assets/guides/image-generation/enable-image-generation.webp)

!!! note "It generates after every reply"
    Once it's on, **Auto-Generate On Reply** is ticked by default, so a picture is made after each reply. Untick it if you'd rather make pictures only when you ask.

## <span class="lv-num">3</span> Pick how the prompt is made

In the same tab:

- **Connection**: your image connection.
- **Mode**: how the picture is described (see the table below). **Scene tool** is the default.
- **Output**: where the picture goes. **Set as background** is the default.

To write your own description, set **Mode** to **Custom prompt** and click **Edit** next to **Active Main Preset**. In **Prompt Studio**, write the **Prompt**, give it a **Preset name**, click **Save as New**, then **Done**.

![Prompt Studio with a prompt about a harbor at night, the preset name Harbor night, and the Save as New button circled](../assets/guides/image-generation/prompt-studio.webp)

## <span class="lv-num">4</span> Make a picture

Click **Generate Now** at the bottom of the tab.

![The bottom of the Image Gen tab, with the Harbor night preset active and the Generate Now button circled](../assets/guides/image-generation/generate-now.webp)

!!! success "You're done when"
    The new picture shows at the bottom of the **ImgGen** tab, and in the chat where your **Output** sends it.

![A generated night harbor picture at the bottom of the Image Gen tab, with Clear, Generate Now and Force Generate below it](../assets/guides/image-generation/generated-preview.webp)

**Clear** removes the current picture. **Force Generate** makes a new one even if the scene hasn't changed.

---

## Prompt modes

| Mode | What it does |
|---|---|
| **Scene tool** | An AI reads the chat and describes the current scene: place, time, weather and mood. The picture is made from that. It skips a new picture if the scene hasn't changed enough. |
| **Custom prompt** | Your own description is sent as it is. Macros like `{{char}}` still work. |
| **Chat-aware custom** | Your text becomes instructions for an AI that reads the chat and writes the description. |

Scene tool and Chat-aware custom use a second AI, the Council sidecar by default. [Prompts & presets](prompts-and-presets.md) explains the modes, presets and how to pick that AI.

<details markdown>
<summary>All the controls in the tab</summary>

| Control | What it opens |
|---|---|
| **Edit** next to the prompt preset, or **Prompt Studio…** in Scene tool mode | **Prompt Studio**: prompts for the scene, the character and the persona, the **Parser** AI, and **Captioning**. |
| **Edit** next to **Active LoRA preset** | **LoRA Studio**: LoRA layers and their strengths, for providers that use them. |
| **Configure Generation…** | **Generation Settings**: the provider's options (size, steps, model and so on), reference images, automation, background display and timeouts. |
| **Caption Image** | Describe an uploaded picture as tags. |
| **Export** / **Import** | Save or load your image generation setup. Works even while it's turned off. |

Changes in **Generation Settings** save right away. **Done** only closes it. Prompt and LoRA presets have their own save buttons.

</details>

## Where the picture goes

| Target | Result |
|--------|--------|
| **Set as background** | Image becomes the chat background at your configured opacity. |
| **Insert into chat** | A new chat message is created with the image as an attachment. |
| **Attach to last message** | The image is appended to the most recent message's attachments. |
| **Preview only** | The picture only shows in the **ImgGen** tab. Handy for testing a prompt. |

Pictures are saved in Lumiverse. Turn on **Add Generated Images to Character Gallery** under **Configure Generation…** to also add them to the character's gallery.

---

## Providers

| Provider | Runs | Strength |
|----------|------|----------|
| **ComfyUI** | Local | Bring-your-own workflow. Full control over samplers, schedulers, checkpoints, and any custom node graph you've already built. |
| **SwarmUI** | Local | Model browsing and component overrides (VAE, text encoders). |
| **SD API** | Local | Connect to a supported stable-diffusion.cpp / A1111 API. |
| **Google Gemini** | Cloud | Prose prompts, multiple aspect ratios, up to 4K. |
| **NovelAI** | Cloud | Anime/illustration with Danbooru-style tags and **director reference images** (character / persona avatars or your own uploads). |
| **NanoGPT** | Cloud | Aggregator — access to Flux, HiDream, DALL·E 3, Imagen 4, Midjourney, Recraft, SDXL, SD 3.5, Reve, and others under one key. |
| **Pollinations** | Cloud | Lightweight provider with optional `enhance`, transparency, and quality tiers. |
| **OpenRouter** | Cloud | Use image-capable models through an OpenRouter connection. |
| **OpenAI** | Cloud | Use an OpenAI image-generation connection (routes to `/images/edits` when a source image is supplied). |
| **Custom (OpenAI-compatible image)** | Cloud / self-hosted | Point at any host with an OpenAI Images-shaped `/images/generations` (Together AI, xAI, Venice compat, Recraft, DeepInfra, LiteLLM, reverse proxies, gateways). Handles both `url` and `b64_json` results. |
| **Together AI** | Cloud | FLUX and other diffusion families via the OpenAI-shaped endpoint. |
| **xAI (Grok Imagine)** | Cloud | Grok Imagine image models; image editing via `/images/edits`. |
| **Venice AI** | Cloud | Native `/image/generate` (negative prompt, aspect ratio + resolution tiers, style presets) plus an OpenAI-compatible connection. |
| **Recraft** | Cloud | Recraft image models; SVG/raster sub-endpoints via the raw override. |
| **DeepInfra** | Cloud | FLUX and other models; `b64_json` responses; LoRA adapters. |
| **Ideogram** | Cloud | Ideogram models; `size` (4.x) or aspect ratio + rendering speed (3.0/2.x); edits ride on the generate endpoint. |
| **Fireworks AI** | Cloud | FLUX and SDXL-class workflow endpoints. |
| **Stability AI** | Cloud | Stable Image Core / Ultra / SD3 (multipart endpoints). |
| **Black Forest Labs** | Cloud | FLUX.2 and FLUX 1.1 Pro; submit-and-poll. |
| **fal.ai** | Cloud | Queue API with a broad model catalog; submit-and-poll. |
| **Replicate** | Cloud | Official and community models; `Prefer: wait` plus polling. |
| **Leonardo.Ai** | Cloud | Leonardo models; submit-and-poll. |
| **Runware** | Cloud | Task-array REST API; can reference Civitai checkpoints directly. |
| **Civitai** | Cloud | Native workflow API (LoRAs, ecosystems, cost preview, free tier) plus a chat-completions image path. |
| **Hugging Face** | Cloud | `hf-inference` text-to-image route. |

See [Setup & Providers](setup.md) for connection setup and per-provider quirks.

---

## Learn more

- [Setup & providers](setup.md): add a connection for your provider, including ComfyUI workflows.
- [Prompts & presets](prompts-and-presets.md): the prompt modes, presets, and tying a preset to a character.
- [Scene, output & timeouts](scene-and-output.md): when a new picture is made, where it goes, and time limits.

## Next

- [Setup & providers](setup.md): add your first image connection.
