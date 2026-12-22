---
status: guide
title: Try out popular presets
---

# Try out popular presets

A **preset** decides how the AI writes: its instructions, its style, its rules. People share presets on **Illarin**, a website for Lumiverse characters, presets, themes and more. In this guide you'll link your Lumiverse to Illarin, send a preset to it, and set it up the way its creator meant.

**Before you start:** have a chat working, so you can see the difference. [Start a chat](../chatting/starting-a-chat.md) shows how. You'll also need an account on [Illarin](https://illarin.com).

**Have a preset file instead?** You can skip Illarin. In the **Preset** tab, click **⋮** (More options) next to the preset list and choose **Import Loom JSON** for a Lumiverse preset, or **Import Legacy Preset** for a SillyTavern one. Then go on from step 3.

---

## <span class="lv-num">1</span> Link Lumiverse to Illarin

You only do this once.

1. Open **Settings** (the gear icon) and choose **Illarin**.
2. Leave **Illarin URL** as it is, give your Lumiverse an **Instance Name** like "Home PC", and click **Link**.
3. Illarin's approval page opens. Sign in if asked, and check that the code there is the same as the one in Lumiverse.
4. Tick **work:receive**, so things you send from Illarin can arrive. Then approve.

Back in Lumiverse, the panel says **Linked**, and **Send pickup** says **Running**.

## <span class="lv-num">2</span> Send a preset from Illarin

1. On Illarin, sign in, open **Browse** and choose **Presets**. To see only presets that work in Lumiverse, pick **Lumiverse** under **Pick your app**.
2. Click a preset you'd like to try.
3. Click the **Send to** button. It names your Lumiverse by its Instance Name, like **Send to Home PC**. If it says **Download for Lumiverse** instead, check that you're signed in on Illarin and that step 1 is done.

Lumiverse checks for sends by itself. When the preset arrives, a message says it was installed successfully.

## <span class="lv-num">3</span> Switch to it

Open the **Preset** tab and pick the new preset in the list at the top. Its name, version and an **Illarin preset** badge show at the top of the panel, with the creator's description under them.

## <span class="lv-num">4</span> Set its prompt variables

Many presets come with **prompt variables**: choices the creator lets you make without editing any text, like the tone or the reply length.

![The Preset tab with a preset that has two prompt variables, and the Configure Prompt Variables button circled](../assets/guides/presets/prompt-variables-button.webp)

1. If the preset has any, a **Configure Prompt Variables** button shows in the **Preset** tab, above the blocks. The number on it says how many there are.
2. Click it. Each part of the preset that has choices gets its own section. Open a section and pick or type your values.
3. Click **Save**.

![The Configure Prompt Variables window with the System Prompt section open, showing a Tone choice and a Reply length slider, and the Save button circled](../assets/guides/presets/prompt-variables-window.webp)

While this preset is in use, the **Prompt Variables** button (the sliders) in the message box opens the same window, so you can change your picks during a chat. **Reset all** puts back the creator's defaults.

## <span class="lv-num">5</span> Follow the creator's notes

Read the description at the top of the **Preset** tab, and the notes on the preset's Illarin page. Creators often say which model the preset suits, or ask you to turn on thinking in the **Reason** tab or to change the **Context Size**. Set those the way they ask.

!!! success "You're done when"
    You send a message, and the reply follows the new preset and the values you picked.

    Nothing arrived from Illarin? In **Settings → Illarin**, check that **Send pickup** says **Running** and that **work:receive** is among the **Granted permissions**. If you changed permissions on Illarin, click **Refresh permissions**. To go back to your old preset, pick it in the list at the top of the **Preset** tab.

---

## Next guide

[Tweak presets](tweak-presets.md)  
Make sense of a preset's blocks, markers and macros, and change one thing.

!!! docs "Want the details?"
    - [Illarin](../settings/illarin.md): permissions, preset updates and unlinking.
    - [Prompt variables](prompt-variables.md): every kind of choice, and how creators add their own.
    - [Preset profiles](preset-profiles.md): switch presets by themselves for a character, persona or chat.
