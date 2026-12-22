---
title: Council Tools
---

# Council Tools

*New to Council? Start with the guide: [Set up Council](index.md).*

A **tool** is one quick job a council member does before each reply, like "suggest a twist" or "check the point of view". Each tool sends a short request to the sidecar AI and returns a note. The notes are what the main AI gets as advice.

You give tools to members in **Council → Setup**. See [Set up Council](index.md).

---

## Read the results

After a reply, open the **Council** tab and click **Feedback**. Each member's results are listed under its name. Click a result to read it, or use its copy button.

The **Feedback** button shows a green dot while Council is on, a spinner while tools run, and the number of results when they're done.

---

## Built-in tools

Lumiverse comes with 17 tools in 5 groups.

**Story Direction**

| Tool | What it does |
|---|---|
| **Suggest Direction** | Suggests where the story should go next. |
| **Analyze Character** | Looks at where a character is now and how they could grow. |
| **Propose Twist** | Suggests a surprise or a reveal. |
| **Voice Concern** | Points out pacing problems, plot holes or missed chances. |
| **Highlight Opportunity** | Points out a story thread worth picking up. |
| **Worldbuilding Note** | Suggests details about the setting. |

**Character Accuracy**

| Tool | What it does |
|---|---|
| **Full Canon Analysis** | Checks that a character from a show, book or game acts exactly like the original. |
| **AU Canon Analysis** | The same, but allows "alternate universe" changes while keeping who they are. |

**Writing Quality**

| Tool | What it does |
|---|---|
| **Prose Guardian** | Finds repeated phrasing and other writing habits, and suggests fixes. |
| **POV Enforcer** | Keeps the point of view (who is telling the story) consistent. |
| **Flame Kindler** | Follows how relationships between characters should grow. |

**Context**

| Tool | What it does |
|---|---|
| **Historical Accuracy** | Checks the story against real history. |
| **Narrative Style Adherence** | Checks that the writing keeps to the style you picked. |
| **Web Search** | Searches the web and passes on what it finds. |

**Content**

| Tool | What it does |
|---|---|
| **Depravity Analyst** | Guides adult (NSFW) scenes. |
| **Scene Generator** | Describes the current scene for [image generation](../image-generation/index.md). |
| **Expression Detector** | Picks the character's facial [expression](../characters/expressions.md) for the moment. |

!!! note "Some tools need setup"
    - **Web Search** only shows up once [Web search](../settings/web-search.md) is turned on with an API URL.
    - **Scene Generator** only shows up once **Enable Image Generation** is on in the **ImgGen** tab.
    - **Expression Detector** always shows up, but it's skipped for characters with no expressions.

---

## Make your own tool

1. In **Council → Setup**, click **+ Create tool** (under **Tools Configuration**, or inside a member next to **Tools**). You can also click **Tool** under **Quick Create** in the **Create** tab.
2. Fill in the **Create Council Tool** window:

    | Field | What to put |
    |---|---|
    | **Tool Name** | A short code name, like `harbor_check`. |
    | **Display Name** | The name you see in the tool list. |
    | **Description** | When the tool is useful. |
    | **Prompt** | The instructions for the tool. This is the main part. |
    | **Structured Output Fields** | Optional. Click **Add Field** for each piece of information you want back, and mention those fields in the prompt. |
    | **Result Variable** | Optional. A name for the result, so presets can use it. |
    | **Store in deliberation** | Adds the result to the advice the main AI gets. |

3. Save. The tool lands in one of your own packs, and shows in the tool list like the built-in ones.

Tools from packs you import show up the same way. Tools from extensions show with an **Extension** label.

<details markdown>
<summary>Make a tool sound like an inner voice</summary>

Tool results are matter-of-fact by default. To get something that sounds like an inner voice, say so in the tool's **Prompt**. For example:

> Give one short, labeled inner aside in the assigned member's voice. Notice one concrete detail from the scene and offer an interpretation. Do not advance the scene or decide what the player's character thinks or does.

That changes what shows in **Council → Feedback**. To also get such asides in the character's reply, tick **Store in deliberation**, make sure your preset has the Council block (`{{lumiaCouncilDeliberation}}`), and add an instruction to the preset like:

> Where useful, adapt one or two Council observations into short, labeled inner asides. Keep them separate from character dialogue and leave the player's choices open.

Without such an instruction, the AI uses Council's advice silently.

</details>

<details markdown>
<summary>Use results in a preset (macros)</summary>

| Macro | Gives you |
|---|---|
| `{{lumiaCouncilDeliberation}}` | All the advice from this reply. The default preset's **Council** block already uses it. |
| `{{loomCouncilResult::name}}` | One tool's result, by its **Result Variable** name. |
| `{{lumiaCouncilToolsActive}}` | `yes` or `no`: whether any tools ran. |
| `{{lumiaCouncilToolsList}}` | The tools that ran, with who ran them. |

</details>

<details markdown>
<summary>MCP tools</summary>

If you connect a server in **Settings → MCP Servers**, its tools can be given to council members too. **Test Connection** only checks the server, so click **Connect** to keep it connected. **Auto-connect on startup** reconnects it when Lumiverse starts.

The main AI can also call MCP tools itself when **Enable Function Calling** is on in your preset. To list them in the prompt, put `{{mcpTools}}` in a preset block:

```text
{{if::{{mcpToolsActive}}}}
Use these tools when they help answer the user's request:
{{mcpTools}}
{{/if}}
```

Tool results go straight back to the AI in the same reply, so it can use them or call another tool. **Max tool rounds** in **Settings → MCP Servers** sets how many rounds one reply can use (1 to 20; leave it empty for the default, usually 3).

</details>

## Related
- [Council settings](setting-up-council.md): every setting in **Setup**.
- [Pack Browser](../packs/index.md): get packs with more Lumias and tools.
