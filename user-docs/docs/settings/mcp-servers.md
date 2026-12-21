---
title: MCP Servers
---

# MCP Servers

MCP servers give the AI extra tools, like reading files, checking a calendar or looking something up in another app. MCP (Model Context Protocol) is a common standard, so many ready-made servers exist. Connect one here and its tools become available to the AI.

---

## <span class="lv-num">1</span> Add a server

1. Open **Settings → MCP Servers**.
2. Click **Add MCP Server**.
3. Give it a **Name** and pick a **Transport**:
    - **Streamable HTTP** for a server on the web. Enter its **URL**.
    - **SSE (Legacy)** for older web servers. Enter its **URL**.
    - **Stdio (Subprocess)** for a program on the computer that runs Lumiverse. Enter the **Command** (like `node` or `python3`) and its **Arguments**. Out of the box, `node`, `bun`, `deno`, `python` and `python3` are allowed; your server admin can allow more with the `MCP_STDIO_ALLOWED_COMMANDS` setting.
4. Add any **Headers** (for web servers) or **Environment Variables** (for programs) the server needs, like an API key. These are stored encrypted.
5. Leave **Auto-connect on startup** on if you want it connected every time Lumiverse starts.
6. Click **Save**.

## <span class="lv-num">2</span> Connect and test

Click **Connect** on the server, then **Test connection**. Once connected, **Discovered tools** lists what the server offers.

!!! success "You're done when"
    The test shows **Pass** and the server lists its tools.

## <span class="lv-num">3</span> Let the AI use the tools

- **While writing:** turn on **Enable Function Calling** in the **Preset** tab's settings. Connected MCP tools are then offered to the model with every reply.
- **Council:** MCP tools also show up in the [Council](../council/council-tools.md) tool list, so you can give them to a member.

The model decides when to use a tool. It gets each tool's result back in the same reply, so it can use it or call another tool. **Max tool rounds** sets how many rounds one reply can use (1 to 20; leave it empty for the default, usually 3).

!!! warning "Only add servers you trust"
    A server's tools can do whatever that server allows, like reading files. Add servers from sources you trust, and turn one off with **Enabled** when you're not using it.

## Next

- [Council Tools](../council/council-tools.md)
- [Web Search](web-search.md)
