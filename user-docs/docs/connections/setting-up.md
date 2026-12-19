---
title: Setting up a connection
---

# Setting up a connection

This guide connects Lumiverse to an AI model. It takes a couple of minutes. Pick the tab that matches your provider in step 2.

---

## <span class="lv-num">1</span> Open the Connect tab

Click **Connect** (the chain-link icon) in the drawer on the right, then click **New Connection**.

![The Connections panel before any connection exists, with the New Connection button circled](../assets/guides/connections/connect-tab.webp)

## <span class="lv-num">2</span> Fill in the form

Give the connection a **Name** you'll recognise, like "Claude for stories". Then:

=== "OpenAI, Anthropic, Google and others"

    1. Pick your **Provider**.
    2. Paste your **API Key**. You'll find it on your provider's website, usually under "API keys".
    3. Choose a **Model**. Click the refresh button next to it to load the list. If the list stays empty, check the key.

=== "OpenRouter"

    1. Pick **OpenRouter** as the **Provider**.
    2. Either paste an **API Key** from openrouter.ai, or leave it empty for now.
    3. If you pasted a key, choose a **Model**.

    If you left the key empty, finish the form, then click **Sign in with OpenRouter to get an API key** under the new connection. OpenRouter saves the key for you. Click the pencil (**Edit**) on the connection afterwards to choose a model.

=== "Pollinations (free)"

    1. Pick **Pollinations (Text)** as the **Provider**.
    2. Choose a **Model**. No API key needed.

=== "A model on your computer"

    For LM Studio, Ollama, KoboldCpp or anything else that offers an "OpenAI-compatible" server:

    1. Start your model app and turn on its server.
    2. Pick **Custom (OpenAI-compatible)** as the **Provider**.
    3. Set **API URL** to the address your app shows, for example `http://localhost:1234/v1`.
    4. Type the **Model** name exactly as your app lists it.
    5. Leave **API Key** empty unless your app asks for one.

![A new connection for a model on your computer: provider Custom (OpenAI-compatible), API URL http://localhost:1234/v1 and a model name filled in](../assets/guides/connections/new-connection-local.webp)

Tick **Set as default connection** and click **Create**.

Your API key is stored encrypted and is never shown again. That's normal. To change it, edit the connection and paste a new one.

## <span class="lv-num">3</span> Check that it works

Click the **⋮** (More actions) button on the connection and choose **Test connection**. You'll see a success message, or an error that says what went wrong.

!!! success "You're done when"
    The test succeeds and the connection shows a check mark, which means it's the one in use. Next, [add a character](../characters/importing-characters.md) and start chatting.

**If the test fails:**

- **The key is rejected**: paste the key again. Make sure you copied all of it.
- **The model isn't found**: pick a different model from the list.
- **A local model can't be reached**: check your model app is running and the **API URL** matches the one it shows.

---

## Using more than one connection

You can make as many connections as you like. Click a connection to switch to it. The check mark shows which one is in use.

Other buttons on each connection: **Edit** (pencil) changes it, and **⋮** has **Duplicate** and **Delete**. Deleting a connection also deletes its saved key, and can't be undone.

<a id="binding-reasoning-settings"></a>

<details markdown>
<summary>Advanced: link reasoning settings to a connection</summary>

Models that "think" before answering often need different reasoning settings. For example, deep thinking for your main model and almost none for a cheap helper model.

Turn on **Bind reasoning settings** in a connection's form, set up the [Reason tab](../presets/reasoning.md) the way you want for that connection, and Lumiverse saves a snapshot. Whenever you switch to that connection, those reasoning settings come back automatically. Switching to a connection without a binding leaves your current reasoning settings alone.

</details>

<a id="sidecar-connection"></a>

<details markdown>
<summary>Advanced: helper ("sidecar") connection</summary>

Some features, such as expression detection, Council tools and image scene analysis, use a separate **sidecar** connection for background work. Pointing it at a small, cheap model keeps costs down while your main connection writes the story. Set it in the **Council** tab under **Sidecar LLM**, or in a feature's own sidecar settings.

</details>

<details markdown>
<summary>Advanced: custom API URLs and proxies</summary>

Every provider lets you change its **API URL**, so you can send requests through a reverse proxy or a regional endpoint. See [Supported providers](providers.md#custom-base-urls-reverse-proxies).

</details>
