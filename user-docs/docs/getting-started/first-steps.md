---
status: guide
title: Your first chat
---

# Your first chat

This guide takes you from a fresh install to your first conversation. You'll do three things: connect an AI model, add a character, and say hello.

Everything happens in the **drawer** on the right edge of the screen. If you don't see a column of tabs there, click the small sparkle button on the right edge to open it. Click a tab to open its panel. To close the drawer, click the **×** at the top of the panel or the sparkle button again.

![Lumiverse with the drawer open: the column of tabs is outlined, with the Characters panel open beside it](../assets/guides/getting-started/drawer-open.webp)

**Before you start:** have an account with an AI provider. If you don't have one yet, [OpenRouter](https://openrouter.ai) is an easy start: one account gives you many models, and you can sign in to it straight from Lumiverse.

The login page detects your browser language and has its own language picker. Your choice there is remembered in that browser. After signing in, **Settings → Language** saves your interface language to your account, so the same choice follows you across devices. Accounts without a saved language start in English, including accounts that previously kept their language only in browser storage.

---

## <span class="lv-num">1</span> Connect an AI model

Lumiverse doesn't include an AI model of its own. A **connection** tells it which provider to use and holds your API key (a password-like code from the provider).

1. Click the **Connect** tab (the chain-link icon).
2. Click **New Connection**.
3. Give it a **Name** you'll recognise, like "My OpenRouter".
4. Pick your **Provider** from the list.
5. Paste your **API Key**, then choose a **Model**. Click the refresh button next to it to load the list.
6. Tick **Set as default connection**, then click **Create**.

!!! tip "Using OpenRouter? Skip the key"
    Leave **API Key** empty and click **Create**. Then click **Sign in with OpenRouter to get an API key** under the new connection. OpenRouter saves the key for you. Click the pencil (**Edit**) to open it again and choose a model.

![A new connection named My OpenRouter with OpenRouter picked as the provider, the API Key left empty and Set as default connection ticked](../assets/guides/connections/new-connection-openrouter.webp)

Your key is stored encrypted. You won't see it again, which is normal.

Want the details? See [Setting up a connection](../connections/setting-up.md).

## <span class="lv-num">2</span> Add a character

A **character** is who the AI plays: a personality, a backstory and a first message. Most people start by importing one someone else made.

1. Click the **Chars** tab (the two-people icon).
2. Click the **+** button (**Add character**) next to the search box.
3. Choose how to add one:
    - **Import File**: pick a character card file (`.png`, `.json`, `.charx` or `.jpg`). You can also drag the file onto the panel.
    - **Import URLs**: paste a link to a character page, for example from Chub.
    - **Create New**: write your own. See [Creating characters](../characters/creating-characters.md).

![The Add character menu open in the Characters panel, with the + button circled](../assets/guides/characters/add-character-menu.webp)

The character now shows up in your list.

## <span class="lv-num">3</span> Start chatting

1. Click the character in the **Chars** list. A new chat opens with the character's first message.
    - Some characters come with more than one opening. If so, Lumiverse asks you to pick one.
2. Type your reply in the box at the bottom and press **Enter**.

!!! success "You're done when"
    The character answers you. That's it, you're chatting.

    If you get an error instead, open the **Connect** tab and check the connection's API key and model. [Troubleshooting](../reference/troubleshooting.md) covers the common errors.

---

## Optional: tell the AI who you are

By default the AI only knows your username. A **persona** gives it a name and a short description of *your* character in the story.

1. Click the **Personas** tab (the theatre-masks icon).
2. Click the **+** button, then **New Persona**.
3. Type a name and click **Create**.
4. Click the new persona to open it, and add a short description of yourself.
5. Double-click the persona to start using it.

See [Creating personas](../personas/creating-personas.md) for tips on what to write.


## Good things to learn next

- [Finding your way around](interface-overview.md): which tabs matter first, and which you can ignore for now.
- [Messages & swipes](../chatting/messages-and-swipes.md): don't like a reply? Get a new one, or edit it.
- [Check what the AI sees](check-what-the-ai-sees.md): read the exact text the AI gets, so you know your changes worked.
- [Presets & Reasoning](../presets/index.md): change how the AI writes and how much it "thinks" first.
