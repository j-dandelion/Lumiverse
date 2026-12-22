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
2. Click **New Script** (the **+**). The **Regex Script Editor** opens.
3. Under **Name**, type "Hide bracket notes".

## <span class="lv-num">2</span> Say what to find

Under **Find & Replace**:

1. In **Pattern**, type: `\[[^\]]*\]`
2. Leave **Replace with** empty. An empty replacement deletes what was found.

The pattern means "a `[`, then anything that isn't a `]`, then a `]`". You don't have to learn regex to use this one.

## <span class="lv-num">3</span> Say where it works

Under **Targeting**:

- **Applies to**: leave **AI** on, so it only touches the AI's replies.
- **Pipeline**: turn **Response** off and **Display** on. **Display** only changes how replies look on screen, so nothing is lost if you change your mind.
- **Scope**: leave **Global**, so it works in every chat.

## <span class="lv-num">4</span> Test and save

Paste a sample into **Live Test**, like `She smiles. [Mood: happy]`. The result should read `She smiles.` with the note gone. Then click **Save**.

!!! success "You're done when"
    The script is listed in the **Regex** tab, and the AI's bracket notes no longer show in your chats.

    Want them back? Switch the script off in the **Regex** tab. Because it only works on **Display**, the notes were never deleted.

---

## Next guide

[Back up your Lumiverse](../data-portability/index.md)  
Save everything in one file, so you can restore it or move to a new computer.

!!! docs "Want the details?"
    - [Regex Scripts](regex-scripts.md): every option, folders, scripts for one character or chat, and more example patterns.
