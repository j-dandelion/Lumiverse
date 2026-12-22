---
status: guide
title: Fix a problem
---

# Fix a problem

Fixes for the problems people run into most. Find what you see below, and try the fixes in order.

If nothing here helps, gather a [Diagnostics report](diagnostics.md) before you ask for help.

---

## The AI doesn't reply

### "Invalid API key"

- Copy the key again from your provider's website, and paste it into the connection with nothing extra around it.
- Check the key belongs to that provider. An OpenAI key doesn't work on an OpenRouter connection.
- Check which connection is active. Each connection has its own key.

### "Connection test failed"

- Check the **API URL** is right for your provider. For most providers, leave it empty.
- Check your provider's status page for an outage.
- If the AI runs on your own computer, make sure that program is running.
- Click **Refresh models** in the connection. If models appear, the connection works.

### "Model not found"

- The model name has to match exactly. Click **Refresh models** and pick it from the list.
- Some models need a paid plan or approval from the provider.

### See exactly what was sent

Lumiverse can keep your last 20 requests to the AI and the answers that came back:

1. Open **Settings → Account**.
2. Switch on **Recent generation requests**.
3. Send a message, then come back here and click a row to see the request and the reply.

![The Recent generation requests section in Settings, Account, switched on, with three requests listed and the switch circled](../assets/guides/reference/recent-generation-requests.webp)

**Copy JSON** and **Copy response** copy them, for example to share with someone helping you. Keys are hidden before anything is saved.

<details markdown>
<summary>More about recent requests</summary>

The history is kept in memory only: switching it off or restarting the server clears it. **Clear history** empties it and leaves it switched on. When a new request arrives after 20, the oldest is dropped. Only you can see your own history, admins included.

Lumiverse doesn't resend a failed request by itself, so retry when you're ready. If you set backup connections, each gets one try. Council keeps its own retry for its tools.

</details>

---

## The reply is wrong

### Empty or cut off

- Raise **Max Response** in the **Preset** tab. It may be too low.
- If you used **Continue**, the AI may think the reply was already finished.

### The AI ignores my instructions

- Use **Dry Run** (in the message box's **Extras** menu) to see exactly what the AI receives. See [Verifying the final prompt](../getting-started/check-what-the-ai-sees.md).
- Check the preset block with your instruction is switched on.
- Move the instruction closer to the end of the chat (a lower depth).

### The AI repeats itself

- Raise **Freq Penalty** or **Pres Penalty** a little in the **Preset** tab.
- Lower **Temperature** slightly.
- Check your lorebook for entries that say the same thing twice.

### Replies are too short or too long

- Change **Max Response** in the **Preset** tab.
- Say how long you want replies in a preset block, like "Write 2 to 4 paragraphs."
- Use **Continue** when a reply stops too soon.

---

## Lorebook entries

### An entry isn't used

- Check the lorebook is attached: to the character, your persona, the chat, or **Always Active**.
- Check the keyword really appears in the chat, and whether **Case Sensitive** is on.
- After a reply, the **WI** tab lists the entries that were used.
- Open the book's **Book settings** and click **Diagnose Current Chat** to see why entries did or didn't match.
- Check the entry is ticked (on), and isn't waiting on a **Cooldown**.

### Too many entries are used

- Add **Secondary Keys** with **Selective Logic**, so an entry needs two words to match.
- Lower **Scan Depth** so fewer recent messages are checked.
- Use **Priority** and the budget limits in **Activation Settings**.
- Put similar entries in a **Group** so only one is used.

See [Keywords & activation](../world-books/keywords-and-activation.md) for how matching works.

---

## Lumiverse feels slow

- In the **Theme** tab, switch off **Glass effects**. The blur can be heavy on the graphics card.
- In the desktop app, set **Rendering** to **Efficiency** in the **Theme** tab. On Linux with Wayland, also switch off **Blur background** under **Use translucent desktop background**.
- Lower **Messages Per Page** in **Settings → Chat**.
- Close drawer tabs you aren't using.
- For a big lorebook, use vector search or budget limits instead of many keywords (see [Advanced features](../world-books/advanced-features.md)).

---

## Accounts and data

### My API keys are gone after reinstalling

Keys are locked with the file `data/lumiverse.identity`. Without that file, saved keys can't be read and you need to enter them again. Always back up the whole `data/` folder.

### I can't sign in

Reset your password from the command line, in the Lumiverse folder:

```bash
bun run reset-password
```

---

## Install and phone problems

- **Linux desktop app has no sound, or graphics problems:** see [Linux graphics and browser troubleshooting](../getting-started/desktop-app-settings.md#linux-graphics-and-browser-troubleshooting).
- **Termux errors:** see [Termux Troubleshooting](termux-troubleshooting.md).
- **Remote access or the home-screen app doesn't work:** see [Tailscale troubleshooting](../getting-started/tailscale.md#troubleshooting).

---

## Still stuck?

1. Copy a report from **Settings → Diagnostics**. The next guide shows how to share it.
2. Use **Dry Run** or **Prompt Breakdown** to see what the AI receives.
3. Look in the terminal where Lumiverse runs for error messages.
4. Press **F12** in your browser and check the **Console** for errors.

[Verifying the final prompt](../getting-started/check-what-the-ai-sees.md) walks through Dry Run and Prompt Breakdown.

---

## Next guide

[Ask for help with a Diagnostics report](diagnostics.md)  
Give a helper the facts about your setup in one copy and paste.
