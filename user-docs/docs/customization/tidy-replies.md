---
status: guide
title: Tidy up replies with a regex script
---

# Tidy up replies with a regex script

Some models keep adding things you don't want to see, like notes in square brackets at the end of every reply. A **regex script** can hide them for you. It finds text that matches a pattern and replaces it, every time, in every chat.

In this guide you'll hide everything in square brackets in the AI's replies. You'll only change how replies look, so your saved messages stay as they are.

---

## <span class="lv-num">1</span> Make a script

1. Open the drawer and click the **Regex** tab.
2. Click the **+** at the top of **Regex Scripts** and choose **New Script**. A script called "New Script" appears in the list, already switched on.

    ![The Regex tab with the + menu open and New Script circled](../assets/guides/customization/regex-new-script.webp)

3. Under the script, click **All options...**. The **Edit Regex Script** window opens.
4. Under **Name**, type "Hide bracket notes".

## <span class="lv-num">2</span> Say what to find

Under **Find & Replace**:

1. In **Pattern**, type: `\[[^\]]*\]`
2. Leave **Replace with** empty. An empty replacement deletes what was found.

The pattern means "a `[`, then anything that isn't a `]`, then a `]`". You don't have to learn regex to use this one.

## <span class="lv-num">3</span> Say where it works

Under **Targeting**:

- **Pipeline**: click **Response** to turn it off, and click **Display** to turn it on. **Display** only changes how replies look on screen, so nothing is lost if you change your mind.
- **Applies to**: leave **AI** on, so it only touches the AI's replies.
- **Scope**: leave **Global**, so it works in every chat.

![The Targeting part of Edit Regex Script: Display circled under Pipeline, AI picked under Applies to, and Global under Scope](../assets/guides/customization/regex-targeting.webp)

## <span class="lv-num">4</span> Test and save

Scroll down to **Live Test** and paste a sample, like `She smiles. [Mood: happy]`. It should find **1 match**, the note. Then click **Save**.

!!! success "You're done when"
    The script is listed in the **Regex** tab, and the AI's bracket notes no longer show in your chats.

    Want them back? Switch the script off in the **Regex** tab. Because it only works on **Display**, the notes were never deleted.

---

## Next guide

[Back up your Lumiverse](../data-portability/index.md)  
Save everything in one file, so you can restore it or move to a new computer.

!!! docs "Want the details?"
    - [Regex scripts](regex-scripts.md): every option, folders, scripts for one character or chat, and more example patterns.
