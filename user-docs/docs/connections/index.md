---
status: guide
title: Connect an AI model
---

# Connect an AI model

Lumiverse doesn't come with an AI model. It talks to one run by an AI provider, like OpenAI, Anthropic, Google or OpenRouter, or one you run on your own computer. A **connection** is the saved link to that model: the provider, the model, and your **API key** (a password-like code from the provider, stored encrypted).

You need one connection to start chatting. This guide sets one up and checks that it works. It takes a couple of minutes.

---

## <span class="lv-num">1</span> Pick a provider

<div class="lv-cards" markdown>

- **One account, many models**

    Services like **OpenRouter** give you hundreds of models from one account. OpenRouter even lets you sign in from Lumiverse instead of copying a key.

- **Already pay for one**

    Use **OpenAI**, **Anthropic**, **Google** or another provider directly, with an API key from their website. This needs pay-as-you-go API credit. A ChatGPT, Claude or Gemini subscription doesn't work here.

- **Run it yourself**

    A model on your own computer through LM Studio, Ollama or KoboldCpp. Free to run, but needs a strong computer.

</div>

## <span class="lv-num">2</span> Open the Connect tab

Click **Connect** (the chain-link icon) in the drawer on the right, then click **New Connection**.

![The Connections panel before any connection exists, with the New Connection button circled](../assets/guides/connections/connect-tab.webp)

## <span class="lv-num">3</span> Fill in the form

Give the connection a **Name** you'll recognise, like "Claude for stories". Then pick the tab for your provider:

=== "OpenAI, Anthropic, Google and others"

    1. Pick your **Provider**.
    2. Paste your **API Key**. You'll find it on your provider's website, usually under "API keys".
    3. Choose a **Model**. Click the refresh button next to it to load the list. If the list stays empty, check the key.

=== "OpenRouter"

    1. Pick **OpenRouter** as the **Provider**.
    2. Either paste an **API Key** from openrouter.ai, or leave it empty for now.
    3. If you pasted a key, choose a **Model**.

    If you left the key empty, finish the form, then click **Sign in with OpenRouter to get an API key** under the new connection. OpenRouter saves the key for you. Click the pencil (**Edit**) on the connection afterwards to choose a model.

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

## <span class="lv-num">4</span> Check that it works

Click the **⋮** (More actions) button on the connection and choose **Test connection**. You'll see a success message, or an error that says what went wrong.

!!! success "You're done when"
    The test succeeds and the connection shows a check mark, which means it's the one in use.

    **If the test fails:**

    - **The key is rejected**: paste the key again. Make sure you copied all of it.
    - **The model isn't found**: pick a different model from the list.
    - **A local model can't be reached**: check your model app is running and the **API URL** matches the one it shows.

---

## Next guide

[Change how the AI writes](../presets/index.md)  
Try another preset, and choose how much the AI thinks before it answers.

Using more than one model? [Switch between models](switch-models.md) shows how to change between them in a second.

!!! docs "Want the details?"
    - [Connection settings](setting-up.md): every field, using several connections, folders, and helper connections.
    - [Supported providers](providers.md): the full list of providers, plus custom URLs and proxies.
    - [Decision models](decisions.md): small, fast models for background jobs.
    - [Tokenizers](../settings/tokenizers.md): how Lumiverse counts what fills the model's memory, if the count looks wrong.
