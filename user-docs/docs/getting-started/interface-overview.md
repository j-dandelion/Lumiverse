---
title: Finding your way around
---

# Finding your way around

Lumiverse has a lot of tabs. You only need five of them to start. This page shows where things are and which parts you can safely ignore for now.

---

## The screen

<!-- screenshot: full window in a chat, default theme, with the three areas labelled -->

- **The chat** fills the middle. Messages from you and the character appear here.
- **The message box** sits at the bottom. Type here and press **Enter** to send.
- **The drawer** is the column of tabs on the right edge. Click a tab to open its panel; click it again to close it.

The first screen you see after signing in lists your recent chats. Click one to pick up where you left off.

## The five tabs you need first

| Tab | Icon | What it's for |
|-----|------|---------------|
| **Connect** | Chain link | Link Lumiverse to an AI provider. Nothing works until you've made one connection. [Guide](../connections/index.md) |
| **Chars** | Two people | Your characters: import, create, and start chats with them. [Guide](../characters/index.md) |
| **Personas** | Theatre masks | Who *you* are in the story. Optional, but recommended. [Guide](../personas/index.md) |
| **Preset** | Branching arrow | The instructions sent to the AI with every message, which shape its writing style. The default works fine to start. [Guide](../presets/index.md) |
| **Reason** | Magic wand | Whether the AI "thinks" before it answers, and how much of that you see. [Guide](../presets/reasoning.md) |

<!-- screenshot: drawer tab column, default theme, the five tabs ringed -->

!!! tip "Tidy up the drawer"
    Right-click the tab column to hide tabs you don't use, and drag tabs to reorder them. Hidden tabs are still one click away in the overflow menu.

## Everything else can wait

The other tabs cover lorebooks, memory, image generation, themes, extensions and more. Come back to them once you're comfortable chatting.

<details markdown>
<summary>Full list of drawer tabs</summary>

**Character & Story**


| Tab | Purpose |
|-----|---------|
| **Profile** | View and edit the active character's card |
| **Characters** | Browse, search, import, and manage your character library |
| **Personas** | Create, switch, and manage user [personas](../personas/index.md) |
| **Lorebook** | Edit [world books](../world-books/index.md) and lorebook entries |
| **Pack Browser** | Browse and install [content packs](../packs/index.md) (Lumias, Looms, themes, tools) |
| **Creator Workshop** | Author your own Lumia items and Loom presets |

**Generation Configuration**


| Tab | Purpose |
|-----|---------|
| **Reasoning** (short label **Reason**) | Configure chain-of-thought, reasoning effort, prompt prefix/suffix, and start-reply-with |
| **Preset** (Loom) | Configure narrative structure, story beats, pacing, Sovereign Hand, and director cues |
| **Composition** | Pick which Lumia/Loom content is active, set context filters, and tune prompt assembly |
| **Connections** | Manage LLM, Embedding Model, Image, Speech-to-Text, and Text-to-Speech API connections |
| **Council** | Configure the Lumia Council, tool functions, and sidecar agents |
| **Summary** | Configure context summarization and truncation |

**Memory & Knowledge**


| Tab | Purpose |
|-----|---------|
| **Memory Cortex** | Browse entities, relationships, font colors, and stats. Manage [vaults and interlinks](../chatting/memory-cortex.md#vaults-interlinks) here. |
| **Databank** | Upload reference documents that the AI can pull from during generation |
| **World Info** | Live readout of which lorebook entries activated for the current generation |
| **Council Feedback** | Inspect the latest council execution — what the tools did and why |

**Visual & Output**


| Tab | Purpose |
|-----|---------|
| **Image Generation** | Configure and trigger AI image / scene generation |
| **Wallpaper** | Set global or per-chat backgrounds (images, video, animated GIFs) |
| **Theme** | Customize colors, accents, fonts, glass effects, and CSS overrides |
| **Regex Scripts** | Author find/replace transformations for prompts or rendered output |

**Meta**


| Tab | Purpose |
|-----|---------|
| **OOC** | Out-of-character comment display settings |
| **Branch Tree** | Visualize and navigate the chat's branch history |
| **Weaver** | Author characters and worlds from your idea through a guided interview |
| **Extensions** | Install and manage [Spindle](../extensions/index.md) extensions |

Spindle extensions can register additional drawer tabs that appear alongside the built-ins.

Extensions can add more tabs of their own.

</details>

---

## Inside a chat

Each message has a few controls:

- **Swipe arrows** flip between different replies to the same message. On the AI's latest message, swiping past the last reply asks for a new one.
- **Edit**: click any message, yours or the AI's, to change its text.
- **Fork chat here** splits the story at that message, so you can try a different direction without losing the original.

[Messages & swipes](../chatting/messages-and-swipes.md) covers these in detail.

The buttons around the message box let you attach images or files, switch persona for this chat, and more.

<details markdown>
<summary>All message box buttons</summary>

- **Attachments**: upload images, audio or documents with your message
- **Persona switcher**: change which [persona](../personas/index.md) is active for this chat
- **Quick Replies**: insert pre-written replies
- **Guided Generation**: steer the next reply with structured guidance
- **Add-ons (puzzle icon)**: toggle [persona add-on](../personas/bindings-and-addons.md#persona-add-ons) blocks for this chat
- **Dry Run**: preview the exact prompt the AI will receive, without sending it
- **Voice input**: dictate through a Speech-to-Text connection
- **Customize composer**: reorder or hide these buttons

</details>

## Jump anywhere with the keyboard

Press **Ctrl+K** (Windows / Linux) or **Cmd+K** (macOS) to open the Command Palette. Type the name of a tab, setting or action and press **Enter**.

## Settings

Click the **gear icon**, or search "Settings" in the Command Palette. Most settings are fine as they are.

<details markdown>
<summary>What's in each settings section</summary>

**Account & Display**

| Section | What's Inside |
|---------|---------------|
| **Account** | Username, password, avatar |
| **Display** | Modal sizing, pagination, toast positions, landing layout, chat heads |
| **Productivity** | (Lumiverse Suite) Quick Toolbar, composer actions, connection picker, and optional advanced surfaces |
| **Chat** | Message-per-page, enter-to-send, draft saving, message render options |
| **Notifications** | Push notification preferences |

**AI & Generation**

| Section | What's Inside |
|---------|---------------|
| **Embeddings** | [Vector embedding](../settings/embeddings.md) provider and indexing config |
| **Memory Cortex** | Entity tracking, salience, sidecar, [memory cortex](../chatting/memory-cortex.md) config |
| **Web Search** | SearXNG integration for the web-search tool |
| **Tokenizers** | Manage tokenizer downloads for accurate token counting |
| **Voice** | Speech-to-Text and Text-to-Speech defaults |
| **MCP Servers** | Manage Model Context Protocol server connections |
| **Guided Generation** | Default templates for guided output |
| **Quick Replies** | Manage the input-area quick-reply library |

**Extensions**

| Section | What's Inside |
|---------|---------------|
| **Extensions** | Manage installed Spindle extensions |
| **Extension Pools** | Per-extension storage quota overrides |

**Operations**

| Section | What's Inside |
|---------|---------------|
| **LumiHub** | LumiHub account and content sharing |
| **Users** | (Multi-user installs) Manage additional user accounts |
| **Data Portability** | Export / import everything, API keys, tickets |
| **Migration** | Import from SillyTavern (Local, SFTP, SMB, Google Drive, Dropbox); re-apply TagLibrary backups |
| **Operator Panel** | Check for updates, switch branches, restart server (requires the runner) |
| **Advanced** | Power-user toggles |
| **Diagnostics** | System health, version, embedding/cortex status |

</details>

## On a phone

On small screens the drawer slides in as a sheet: swipe in from the edge or tap a tab icon. You can also add Lumiverse to your home screen to use it like an app. To reach Lumiverse on your phone while it runs on your computer, see [Use it from anywhere](tailscale.md).
