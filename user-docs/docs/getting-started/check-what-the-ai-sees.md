---
status: guide
title: Verify the final prompt
---

# Verify the final prompt

Everything you set up, your preset, character, persona, lorebooks and memory, ends up as one long text that Lumiverse sends to the AI: the **final prompt**. Two tools let you read it. Use them after you tweak a preset, or whenever you change something and want to know it worked.

| Tool | When to use it | Where to find it |
|------|----------------|------------------|
| **Dry Run** | Before you send: what the AI *will* get | **Extras** (the **⋯** button) in the message box |
| **Prompt Breakdown** | After a reply: what the AI *did* get | The bar-chart button on an AI reply |

---

## <span class="lv-num">1</span> Dry Run: before you send

1. Open a chat. If you like, type your next message in the box first. Dry Run includes it.
2. Click **Extras** (the **⋯** button) in the message box and choose **Dry Run**.

![The Extras menu open above the message box, with Dry Run circled](../assets/guides/getting-started/dry-run-menu.webp)

The **Prompt Dry Run** window opens. Nothing is sent to the AI, so it costs nothing.

- **Messages**: every message in the order the AI reads them, each marked system, user or assistant. Click one to read it in full.
- **Assembly Breakdown**: how many tokens each part takes up.
- **World Info** and **Databanks**: how many lorebook entries were activated, and which files were found. When memory is on, a **Long-Term Memory** line shows which memories were found.
- **Context Budget**: whether older chat messages had to be left out to fit.
- **Parameters**: the final settings, such as temperature, after all overrides.

![The Prompt Dry Run window with its sections closed: Messages, Assembly Breakdown, World Info, Databanks, Context Budget and Parameters, and Find, Raw and Copy at the bottom](../assets/guides/getting-started/dry-run-window.webp)

!!! note "Dry Run is grayed out"
    It needs a preset. Pick one in the **Preset** tab.

## <span class="lv-num">2</span> Prompt Breakdown: after a reply

1. Hover over an AI reply and click the bar-chart button (**Prompt Breakdown**). You can also right-click the reply and choose it there.

    ![An AI reply with its row of buttons showing, and the bar-chart button circled](../assets/guides/getting-started/prompt-breakdown-button.webp)

2. The window splits that reply's prompt into groups, such as **Lumiverse Prompts** (your preset's blocks), **Chat History**, **World Info**, **Long-Term Memory** and **Extensions / Author's Note**. The bar at the top shows how much of the prompt each group used.

3. Click a part to read its text. The bottom of the window shows the total tokens, and, if you've set a context size, how much of it that is.

![The Prompt Breakdown window: a colored bar, then the Lumiverse Prompts group listing each block with its tokens and share](../assets/guides/getting-started/prompt-breakdown-window.webp)

Only AI replies have this button. A character's opening message has no breakdown, because no prompt was sent for it.

## <span class="lv-num">3</span> Raw mode: the exact text

Both windows have a **Raw** button at the bottom. It shows the prompt as plain text, exactly as the AI reads it: every message in order, marked with its role (`### [1] SYSTEM`, `### [2] USER` and so on), with every macro filled in. The settings follow at the end under `### PARAMETERS`.

- Click **Raw** for the plain text.
- Click again (the button now says **JSON**) for the same thing as JSON data.
- Click **Visual** to go back.
- **Copy** copies what you're looking at. **Find** (or **Ctrl+F**, **Cmd+F** on a Mac) searches it.

![Dry Run in raw mode: the prompt as plain text starting with ### [1] SYSTEM, and the button at the bottom, now labeled JSON, circled next to Find and Copy](../assets/guides/getting-started/raw-mode.webp)

!!! warning "Raw mode in Prompt Breakdown is rebuilt"
    Prompt Breakdown rebuilds the raw text from your setup as it is *now*. If you changed the preset, persona, character or a lorebook since that reply, the raw text can differ from what was really sent. The normal view still shows what was sent. For an exact copy of the next prompt, use Dry Run's raw mode.

## <span class="lv-num">4</span> Check your change

- **A preset block you edited**: search for a few of its words. If they aren't there, the block is switched off, or another preset is active.
- **Macros**: in raw mode every macro should be replaced with real text. If you still see `{{` and `}}`, Lumiverse didn't recognize that macro. Check its spelling in the Macros reference.
- **Lorebook entries**: Dry Run's **World Info** line shows how many entries were activated. Search for words from your entry to see where it landed.
- **Memory**: look for your summary and the **Long-Term Memory** part.
- **Character and persona**: check that the right descriptions are there, and that it's the persona you meant.
- **Chat cut short**: if **Context Budget** says messages were clipped, the oldest part of the chat was left out. Raise **Context Size** in the **Preset** tab, or lower **Max Response**.

!!! success "You're done when"
    You can find your change in the raw text.

---

## Next guide

[Add your first character](../characters/index.md)  
That's all the Models & Presets guides. The next one, in the **Characters** tab, brings in a character for the AI to play.

!!! docs "Want the details?"
    - [Recent requests](../settings/request-history.md): what was sent to the AI and what came back, for every request.
    - [How presets work](../presets/understanding-presets.md): where the text you just read comes from.
    - [Prompt blocks](../presets/prompt-blocks.md): change, add or reorder that text.
    - [Macros reference](../presets/macros-reference.md): every macro and what it becomes.
    - [Keywords & activation](../world-books/keywords-and-activation.md): why a lorebook entry did or didn't come in.
