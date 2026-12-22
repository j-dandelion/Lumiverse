---
title: Council settings
---

# Council settings

*New to Council? Start with the guide: [Set up Council](index.md).*

The **Council** is a team of AI advisors, each a **Lumia**, that run quick checks called **tools** before each reply. This page covers the three views of the **Council** tab, then every setting in **Setup**, top to bottom.

**Where:** **Council** tab in the drawer.

## The three views

The **Council** tab has three views at the top:

| View | What it's for |
|---|---|
| **Setup** | Turn Council on, pick the sidecar, add members and give them tools. |
| **Feedback** | Read what each tool said for the last reply. A green dot means Council is on, and a number shows how many results there are. |
| **OOC** | Short out-of-character comments next to the story. See [OOC](../chatting/ooc.md). |

## Council or group chat?

| | Council | [Group chat](../chatting/group-chats.md) |
|---|---|---|
| **Who replies** | Only your character | Several characters take turns |
| **Advisors** | Give notes behind the scenes | Talk in the chat |
| **Tools** | Yes | No |

<details markdown>
<summary>How the advice reaches the AI</summary>

After you send a message, each member runs its tools on the sidecar. Lumiverse puts the results together into a **deliberation** and adds it to what the main AI reads.

The default preset already has a **Council** block that adds the deliberation when Council is on. If you use another preset, add it yourself: in the **Preset** tab, click **Add Prompt**, then pick **Council Deliberation** under **Lumiverse Council**. Without it, the main AI never sees the advice.

</details>

<details markdown>
<summary>Chimera Mode</summary>

**Chimera Mode** (under **Lumia Modes** in **Setup**) is a different idea: it merges several Lumia looks into one blended character, picked under **Lumia Selection**. It's for character setups, not for advisors. While Council is on, the **Lumia Selection** pickers are turned off.

</details>

---

## Profiles and loadouts

At the top, **Profiles** lets you save your Council setup (members, tools and sidecar) so it comes back by itself:

| Button | Saves the current setup for |
|---|---|
| **Defaults** | Every chat that has nothing more specific |
| **Character** | Every chat with the current character |
| **Chat** | Only the open chat |

A label shows which one is in use: **CHAT**, **CHAR** or **DEFAULT**. Click the button again to save over it, or the small **×** to remove it. **Character** and **Chat** need a chat to be open.

Under **Council Loadout**, the menu shows **Custom** until you save one. The save button next to it stores the current setup as a named loadout, so you can switch between setups in one click.

---

## Sidecar LLM

The **sidecar** is the AI connection the tools run on. It's also used for expression detection and other background jobs.

| Setting | What it does |
|---|---|
| **Connection Profile** | Which connection to use. Pick one from your [connections](../connections/index.md). |
| **Model** | Click the box to see that connection's models, or type one. |
| **Temperature**, **Top P**, **Max Tokens** | How varied and how long each tool's answer can be. The defaults are fine. |

!!! tip "Use a small, fast model"
    Tools write short notes, not story. A small, cheap model keeps Council quick and costs low.

---

## Tools Configuration

**Mode** decides where tools run:

- **Sidecar**: each tool gets its own request to the sidecar. This is the default.
- **Inline**: the main AI runs the tools itself, with no sidecar. This only works when **Enable Function Calling** is on in your preset's completion settings. A warning shows if it's off.

**+ Create tool** opens the tool editor, and **Open Workshop** opens the **Create** tab. See [Council tools](council-tools.md#make-your-own-tool).

---

## Context Settings

| Setting | What it does |
|---|---|
| **Context Window** | How many recent messages the tools read. |
| **Max Words / Tool** | Asks each tool to keep its answer under this many words. |
| **Timeout (ms)** | How long to wait for a tool before giving up. |
| **Include User Persona**, **Include Character Info**, **Include World Info** | Send your persona, the character card and active lorebook entries to the tools. On by default. |
| **Exclude Latest User Message from Sidecar** | Leaves your newest message out of what the tools read. Try it if a small sidecar model answers your message instead of giving advice. |
| **Allow User Control** | Lets the tools suggest what your own character says and does. Off by default, so they only plan for the other characters. |
| **Retain Results for Regens/Swipes** | Reuses the last advice when you regenerate, swipe or continue, instead of asking again. Saves time and money. |

---

## Council Members

| Setting | What it does |
|---|---|
| **Role** | A short job title, like "Plot Enforcer". It helps the member focus its advice. |
| **% Chance** | How likely the member is to speak on each reply. 100 means always. 70 means about 7 replies in 10. 0 turns the member off without removing it. |
| **Tools** | The tools this member runs. Click **Assign Tools** to change them, then **Done**. |

Each member brings its Lumia's personality to its advice. Give different members different tools, for example a "Plot Advisor" with the story direction tools and a "Style Coach" with the writing quality tools. To remove a member, click its trash button.

<details markdown>
<summary>Remember earlier advice (historical deliberations)</summary>

Under each assigned tool, **Historical deliberations retained** sets how many of that tool's earlier answers it gets to see in this chat, from 0 to 10. Use it for tools that build on a plan, like **Suggest Direction**.

- It's set per member and per tool, and starts at 0 (off).
- It only counts successful answers in the same chat.
- The main AI gets these as background only. They don't override the chat, the lorebook or your newest message.
- The tool itself doesn't see its own earlier answers, so it doesn't just repeat them.

</details>

---

## Check what the tools said

Open the **Feedback** view in the **Council** tab after a reply. Results are grouped by member. Click a result to read it, or use its copy button.

If a tool fails, Lumiverse asks whether to **Retry Failed** or **Continue Anyway** with the answers that worked.

## Related
- [Council tools](council-tools.md): what each tool does.
