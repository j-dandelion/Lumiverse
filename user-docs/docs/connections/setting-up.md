---
title: Connection settings
---

# Connection settings

*New to connections? Start with the guide: [Connect an AI model](index.md).*

A **connection** is the saved link to an AI model: the provider, the model and your API key. You need one to chat, and you can keep as many as you like, for example a cheap model for everyday chat and a stronger one for big scenes.

**Where:** **Connect** tab (the chain-link icon). **New Connection** makes one; the pencil (**Edit**) on a connection opens it again.

## The form

| Field | What it does |
|---|---|
| **Name** | A name you'll recognise, like "Claude for stories" |
| **Provider** | The company or app that runs the model. See [Supported Providers](providers.md) |
| **API Key** | The password-like code from your provider. Stored encrypted and never shown again; paste a new one to change it |
| **API URL** | Where requests go. Filled in for most providers; change it for a local model, a proxy or a regional endpoint |
| **Model** | Which of the provider's models to use. The refresh button next to it loads the list |
| **Set as default connection** | The connection Lumiverse falls back to when no other one is picked. It gets a star in the list |
| **Bind reasoning settings** | Saves the current **Reason** tab settings with this connection. See below |

## The connection list

| You see | It means |
|---|---|
| A check mark | The connection in use. Click another connection to switch |
| A star | The default connection |
| **Sign in with OpenRouter to get an API key** | Shown on OpenRouter connections without a key. OpenRouter saves the key for you |
| Pencil (**Edit**) | Opens the form again |
| **⋮** (More actions) | **Test connection**, **Duplicate**, **Delete**. Deleting also deletes the saved key, and can't be undone |

**Switch connection** in the message box does the same as clicking a connection here: it changes the connection in use for every chat, until you pick another. Only a group chat can keep a connection of its own, under **Tools → Group Settings → Connection Profile**.

## Keep them tidy

- **Search** the **Connect** tab by name, provider, model or folder.
- Click **New Folder** to group connections. Drag a connection onto a folder, or pick its folder when you edit it. Connections without one sit in **Uncategorized**. Deleting a folder doesn't delete its connections.
- **Recently used** at the top shows the last four you picked of each kind.

## Other kinds of connection

The **Connect** tab also has sections for decision models, embedding models, image generation, speech-to-text and text-to-speech. You don't need any of these to chat. See [Decision Models](decisions.md), [Embeddings](../settings/embeddings.md), [Setup & Providers](../image-generation/setup.md) for pictures, and [Speech-to-Text](../chatting/speech-to-text.md) and [Text-to-Speech](../chatting/text-to-speech.md).

<a id="binding-reasoning-settings"></a>

## Link reasoning settings to a connection

Models that "think" before answering often need different reasoning settings. For example, deep thinking for your main model and almost none for a cheap helper model.

Turn on **Bind reasoning settings** in a connection's form, set up the [Reason tab](../presets/reasoning.md) the way you want for that connection, and Lumiverse saves a snapshot. Whenever you switch to that connection, those reasoning settings come back automatically. Switching to a connection without a binding leaves your current reasoning settings alone.

<a id="sidecar-connection"></a>

## Helper ("sidecar") connection

Some features, such as expression detection, Council tools and image scene analysis, use a separate **sidecar** connection for background work. Pointing it at a small, cheap model keeps costs down while your main connection writes the story. Set it in the **Council** tab under **Sidecar LLM**, or in a feature's own sidecar settings.

## Custom API URLs and proxies

Every provider lets you change its **API URL**, so you can send requests through a reverse proxy or a regional endpoint. See [Supported Providers](providers.md#custom-base-urls-reverse-proxies).

## Related

- [Supported Providers](providers.md)
- [Decision Models](decisions.md)
- [Reasoning](../presets/reasoning.md)
