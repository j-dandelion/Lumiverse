---
status: guide
title: Connections
---

# Connections

Lumiverse doesn't come with an AI model. It talks to one run by an AI provider, like OpenAI, Anthropic, Google or OpenRouter, or one you run on your own computer. A **connection** is the saved link to that model.

You need one connection to start chatting. You can add more later, for example a cheap model for everyday chat and a stronger one for big scenes.

---

## What a connection holds

| Part | What it is |
|------|------------|
| **Provider** | The company or app that runs the model |
| **Model** | Which of that provider's models to use |
| **API key** | A password-like code from the provider that lets Lumiverse use your account. Stored encrypted. |
| **Default** | The connection Lumiverse uses unless you pick another |

## Which provider should I pick?

<div class="lv-cards" markdown>

- **Try it free**

    **Pollinations** has free models that need no API key. Handy for a quick test.

- **One account, many models**

    **OpenRouter** gives you hundreds of models from one account, and you can sign in from Lumiverse instead of copying a key.

- **Already pay for one**

    Use **OpenAI**, **Anthropic**, **Google** or any of the [other providers](providers.md) directly.

- **Run it yourself**

    A model on your own computer through LM Studio, Ollama or KoboldCpp. Free to run, but needs a strong computer.

</div>

Ready? [Set up your first connection](setting-up.md).

## Other kinds of connection

The **Connect** tab also has sections for decision models, embedding models, image generation, speech-to-text and text-to-speech. You don't need any of these to chat. They're covered in their own guides, such as [Decision models](decisions.md), [Embeddings](../settings/embeddings.md) and [Image Generation](../image-generation/index.md).

## Keep them tidy

Once you have a few connections:

- **Search** the **Connect** tab by name, provider, model or folder.
- Click **New Folder** to group them. Drag a connection onto a folder, or pick its folder when you edit it. Connections without one sit in **Uncategorized**. Deleting a folder doesn't delete its connections.
- **Recently used** at the top shows the last four you picked of each kind.

## In this section

- [Setting up a connection](setting-up.md): step by step
- [Supported providers](providers.md): the full list, plus custom and local endpoints
