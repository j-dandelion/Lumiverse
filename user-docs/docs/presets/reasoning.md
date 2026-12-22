---
title: Reasoning
---

# Reasoning

*New to presets? Start with the guide: [Change how the AI writes](index.md).*

Some AI models can "think" before they answer: they work through the scene privately, then write the reply. This often gives smarter, more consistent replies, but it costs more and takes longer.

The **Reason** tab (the magic-wand icon) controls this. If you're happy with your replies, you don't need to touch it. The defaults work with every model.

![The Reasoning panel with its default settings: DeepSeek-style think tags, Auto-parse thoughts on and API Reasoning off](../assets/guides/presets/reason-tab.webp)

---

## Turn on thinking for models that support it

Many newer models, such as Claude, Gemini, the OpenAI reasoning models and DeepSeek, can think natively.

1. Open the **Reason** tab.
2. Turn on **API Reasoning**.
3. Pick a **Reasoning Effort**. Higher means more thinking: better for tricky scenes, but slower and more expensive. **Auto** lets the model decide.

The effort choices depend on your provider and model. If the model only supports thinking on or off, the tab says so next to **Reasoning Effort**.

!!! tip "Not sure? Leave it off"
    Thinking is optional. Turn it on if replies feel shallow or forget details, and turn it off if they get slow or pricey.

## Hide the thinking from the reply

Some models write their thinking straight into the reply, wrapped in tags like `<think> … </think>`. With **Auto-parse thoughts** on (the default), Lumiverse takes that part out of the reply text so you only see the story.

If thinking text still shows up in replies, the model probably uses different tags. Click one of the quick buttons above **Prefix** (**DeepSeek**, **Claude** or **o1**) to match common formats, or type the model's opening and closing tags into **Prefix** and **Suffix**.

## Keep or drop old thinking

**Keep in prompt history** decides whether the model sees its earlier thinking on later turns. The default drops all of it, which keeps requests smaller and cheaper. This doesn't change what you see in the chat.

---

<details markdown>
<summary>Other settings on this tab</summary>

| Setting | What it does |
|---------|--------------|
| **Thinking Display** | For providers that can return a summary of the model's thinking: **Auto** uses the model's default, **Summarized** asks for summary text, **Omitted** asks for none. Only sent when **API Reasoning** is on. |
| **Clear Thinking** | Z.AI only. Controls whether reasoning is cleared between turns. |
| **Replay Thought Signatures** | Gemini and Vertex only. Keeps optional thought signatures for stronger reasoning across turns. |
| **Start Reply With** | Text the AI's reply always begins with. Useful for steering the first words. |
| **Custom Body** | Extra JSON sent with every request. For advanced users. |

</details>

## Different settings for different connections

If you use more than one model, you can save reasoning settings on each connection so they switch automatically. See [Link reasoning settings to a connection](../connections/setting-up.md#binding-reasoning-settings).

## Reasoning and presets

The **Reason** tab only holds the thinking settings above. The instructions the AI gets with every message live in the **Preset** tab. See [Change how the AI writes](index.md) for how the two fit together.
