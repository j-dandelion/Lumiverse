---
title: Tabs & settings
---

# Tabs & settings

*New to Lumiverse? Start with the guide: [Find your way around](interface-overview.md).*

This page lists every tab in the drawer and every section in **Settings**, with what each one is for.

---

## Drawer tabs

**Where:** the column of tabs on the right edge of the screen. Right-click the column and choose **Configure Tabs** to hide, reorder or group them. [Organize your tabs](hide-tabs.md) walks through it.

The tab column uses short labels for some tabs: **Chars** (Characters), **Connect** (Connections), **Browser** (Pack Browser), **Party** (Multiplayer), **Lore** (Lorebook), **Memory** (Memory Cortex), **Data** (Databank), **Create** (Creator Workshop), **Compose** (Composition), **WI** (World Info), **ImgGen** (Image Generation), **Wallppr** (Wallpaper), **Regex** (Regex Scripts), **Branch** (Branch Tree) and **Extend** (Extensions).

**Character & Story**


| Tab | Purpose |
|-----|---------|
| **Profile** | View and edit the active character's card |
| **Characters** | Browse, search, import, and manage your character library |
| **Personas** | Create, switch, and manage user [personas](../personas/index.md) |
| <span id="tab-multiplayer"></span>**Multiplayer** (short label **Party**) | Host or join a room and chat with characters alongside friends |
| **Lorebook** | Edit [world books](../world-books/index.md) and lorebook entries |
| **Pack Browser** | Browse and install [content packs](../packs/index.md) (Lumias, Looms, themes, tools) |
| **Creator Workshop** | Author your own Lumia items and Loom presets |

**Generation Configuration**


| Tab | Purpose |
|-----|---------|
| **Reasoning** (short label **Reason**) | Configure chain-of-thought, reasoning effort, prompt prefix/suffix, and start-reply-with |
| **Preset** (Loom) | Configure narrative structure, story beats, pacing, Sovereign Hand, and director cues |
| <span id="tab-composition"></span>**Composition** | Pick which Lumia/Loom content is active, set context filters, and tune prompt assembly |
| **Connections** | Manage LLM, Embedding Model, Image, Speech-to-Text, and Text-to-Speech API connections |
| **Council** | Configure the Lumia Council, tool functions, and sidecar agents. Its **Feedback** view shows what the tools did last time, and its **OOC** view holds the out-of-character comment settings |
| **Summary** | Configure context summarization and truncation |

**Memory & Knowledge**


| Tab | Purpose |
|-----|---------|
| **Memory Cortex** | Browse entities, relationships, font colors, and stats. Manage [vaults and interlinks](../chatting/memory-cortex.md#vaults-interlinks) here. |
| **Databank** | Upload reference documents that the AI can pull from during generation |
| **World Info** | Live readout of which lorebook entries activated for the current generation |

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
| **Branch Tree** | Visualize and navigate the chat's branch history |
| **Weaver** | Author characters and worlds from your idea through a guided interview |
| **Extensions** | Install and manage [Spindle](../extensions/index.md) extensions |

Extensions can add more tabs of their own.

## Settings sections

**Where:** the gear icon, or search "Settings" in the Command Palette (**Ctrl+K** or **Cmd+K**). They're listed here in the order the settings sidebar shows them. Some only show for admins or the owner of the Lumiverse install.

| Section | What's inside |
|---------|---------------|
| **Year in Review** | A look back at your chats, characters and models. See [Year in Review](../settings/year-in-review.md) |
| <span id="settings-account"></span>**Account** | Username, password and avatar, plus [Recent generation requests](../settings/request-history.md) |
| <span id="settings-display"></span>**Display** | **Language**, zoom, long messages, window width, the drawer, where pop-up notices show, chat heads and how many recent chats the home screen lists |
| **Key Bindings** | Shortcuts for the desktop app and extensions. See [Keyboard shortcuts](../reference/keyboard-shortcuts.md) |
| <span id="settings-chat"></span>**Chat** | [Display mode](../customization/display-modes.md), chat width, pictures in messages, messages per page, the message box, [Regeneration feedback](../chatting/regen-feedback.md), message info and swipes |
| **Extensions** | Settings for installed [extensions](../extensions/managing.md) |
| **Guided Gen** | Your saved [guides](../chatting/guided-generation.md) |
| **Quick Replies** | Your [quick reply](../chatting/quick-replies.md) sets |
| <span id="settings-extension-pools"></span>**Extension Pools** | Storage limits for each extension |
| **Web Search** | The [search service](../settings/web-search.md) the AI can use: SearXNG, Exa, Tavily or DeepSeek |
| **Embeddings** | The [embeddings](../settings/embeddings.md) provider for memory and lorebook search |
| **Memory Cortex** | [Memory Cortex](../chatting/memory-cortex.md) settings |
| **Inference** | [Local inference scheduling](../settings/inference-scheduling.md), so local models take turns on your graphics card |
| **Notifications** | [Push notifications](../settings/push-notifications.md) for finished or failed replies, and your devices |
| **Voice** | [Text-to-speech](../chatting/text-to-speech.md) and [Speech-to-text](../chatting/speech-to-text.md) |
| **MCP Servers** | Outside tool servers the AI can call. See [MCP servers](../settings/mcp-servers.md) |
| <span id="settings-advanced"></span>**Advanced** | [Long-term memory](../chatting/memory.md) settings and other expert options |
| **LumiHub** | [LumiHub](../settings/lumihub.md) linking |
| **Illarin** | [Illarin](../settings/illarin.md) linking |
| **Data** | [Export](../data-portability/exporting.md) and [import](../data-portability/importing.md) everything |
| **Diagnostics** | System health and version, and a report to [ask for help](../reference/diagnostics.md) |
| <span id="settings-stream-deck"></span>**Stream Deck** | Tokens for the Stream Deck plugin |
| **SSO** (owner) | [Single sign-on](../settings/sso.md) providers |
| **Operator** (owner) | Updates, branches, restarts and [disk health](../settings/disk-health.md). Needs the start script's runner. |
| **Tokenizers** (admin) | [Tokenizers](../settings/tokenizers.md) for accurate token counts |
| **Users** (admin) | [User accounts](../settings/users.md) on a shared install |
| **Migration** (admin) | Import from [SillyTavern](../data-portability/from-sillytavern.md), and re-apply TagLibrary backups |

## Related
- [The chat screen](../chatting/index.md): every message box button and message action.
- [Keyboard shortcuts](../reference/keyboard-shortcuts.md)
