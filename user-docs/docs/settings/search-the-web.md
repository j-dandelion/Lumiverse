---
status: guide
title: Let the AI search the web
---

# Let the AI search the web

The AI only knows what it learned when it was trained, plus your chat. With web search on, it can look things up while it writes: today's weather for a scene, a real place's history, a recent news story.

**Before you start:** get an API key from a search service, such as **Tavily** or **Exa**. Sign up on its website and copy the key. (If you run your own **SearXNG**, you need its address instead.)

---

## <span class="lv-num">1</span> Connect the search service

1. Open **Settings** (the gear icon) and choose **Web Search**.
2. Turn on **Enable web search**.
3. Pick your service under **Provider**, and paste your key in **API Key**. For SearXNG, put its address in **API URL**.
4. Click **Save Web Search Settings**.

![The top of Settings, Web Search: Enable web search and Allow the model to search during generation circled, and the Provider list under them](../assets/guides/settings/web-search-enable.webp)

## <span class="lv-num">2</span> Test it

Type something in **Test Query**, like "weather in Lisbon today", and click **Test Web Search**. The **Preview** shows what the AI would get.

## <span class="lv-num">3</span> Let the AI use it while it writes

Still in **Settings → Web Search**, turn on **Allow the model to search during generation**, and save again.

## <span class="lv-num">4</span> Try it

In a chat, ask about something recent, like *"What's the weather like in Lisbon right now?"* The AI decides when a search is worth it. It won't search for things it can answer from the story.

!!! success "You're done when"
    The test passes, and a reply mentions something the AI could only know from the web.

    It never searches? Your model must support tool use, and **Enable Function Calling** must be on in the **Preset** tab's settings. It's on in the default preset.

---

## Next guide

[Install an extension](../extensions/index.md)  
Add features other people have built.

!!! docs "Want the details?"
    - [Web search](web-search.md): every provider, running your own SearXNG, and the search options.
    - [Council tools](../council/council-tools.md): give the **Web Search** tool to a Council member instead.
    - [MCP servers](mcp-servers.md): give the AI other tools, like reading files or checking a calendar.
