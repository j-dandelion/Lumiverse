---
title: Web Search
---

# Web Search

Web search lets the AI look things up online, like today's weather or a recent news story. You connect a search service once, then give the **Web Search** tool to a [Council](../council/index.md) member, or let the model search on its own while it writes.

You can use one of four search services:

- **SearXNG:** a free search engine you run yourself. Searches stay on your own server.
- **Exa**, **Tavily** or **DeepSeek:** hosted services. You need an API key from their website. DeepSeek searches can be at most 128 characters long.

---

## <span class="lv-num">1</span> Connect a search service

1. Open **Settings → Web Search**.
2. Turn on **Enable web search**.
3. Pick a **Provider**.
4. For SearXNG, enter your server's address in **API URL**. For Exa, Tavily or DeepSeek, paste your **API Key**. Each provider keeps its own key, so switching back and forth is safe.
5. Click **Save Web Search Settings**.

## <span class="lv-num">2</span> Test it

Type something in **Test Query** and click **Test Web Search**. The **Preview** shows what the AI would get. The test uses what's in the form right now, even before you save.

!!! success "You're done when"
    The test finds results and the **Preview** shows text from them.

## <span class="lv-num">3</span> Let the AI use it

You have two ways:

- **Council:** open the **Council** tab, click **Assign Tools** on a member, and tick **Web Search**. That member can now search while the council talks it over. See [Council Tools](../council/council-tools.md).
- **While writing:** turn on **Allow the model to search during generation** in **Settings → Web Search**. Your preset needs function calling for this.

The AI decides when a search is worth it. It won't search for things it can answer from the chat.

---

<details markdown>
<summary>Running your own SearXNG</summary>

1. **Run SearXNG** somewhere Lumiverse can reach (a Docker container on the same host is the easiest path).
2. **Enable JSON output** in your SearXNG `settings.yml`:
    ```yaml
    search:
      formats:
        - html
        - json
    ```
3. **(Optional) Require an API key** by putting a reverse proxy in front of SearXNG that checks the `Authorization: Bearer …` header. Lumiverse sends the key you provide using this scheme.
4. Note your instance's base URL — for example `https://searxng.example.com` or `http://localhost:8080`.

!!! warning "Public SearXNG instances will rate-limit you"
    The community list at [searx.space](https://searx.space) is fine for testing, but instances there throttle quickly and may block the JSON endpoint entirely. For day-to-day use, run your own.

</details>

<details markdown>
<summary>Search options</summary>

| Field | Default | Range | What it does |
|-------|---------|-------|--------------|
| **Engines** | (empty) | up to 20 | Comma-separated SearXNG engine allowlist (`google, brave, duckduckgo`). Leave empty to use whatever your SearXNG instance has enabled by default. |
| **Language** | `all` | any SearXNG code | Result language filter. `all` accepts everything; `en-US`, `de`, `ja` etc. narrow it. |
| **Safe Search** | Moderate | Off / Moderate / Strict | Maps to SearXNG's `safesearch=0/1/2`. |
| **Timeout (ms)** | 15,000 | 5,000 – 120,000 | How long Lumiverse waits for both the search request and each page fetch before giving up. |
| **Default Results** | 3 | 1 – 10 | Result count used when the council member doesn't specify one. |
| **Max Results** | 5 | 1 – 20 | Hard cap on results, even if a tool asks for more. Must be ≥ Default Results. |
| **Pages to Scrape** | 3 | 1 – 10 | Of the search results, how many to extract text from. SearXNG fetches those pages; Exa, Tavily, and DeepSeek use their native extraction. Smaller is faster; larger gives the model more material to work with. |
| **Chars per Page** | 3,000 | 500 – 20,000 | Per-page text cap applied after extraction. Keeps the context block from blowing past the chat context. |

</details>

<details markdown>
<summary>OpenRouter's own web search</summary>

An OpenRouter connection has its own **Web Search** switch under **Plugins** in the connection's settings. That one runs at OpenRouter and adds web results to every reply from that connection. It has nothing to do with the search service you set up here. You can use either, both or neither.

</details>

---

## If something goes wrong

| Symptom | Likely cause |
|---------|--------------|
| "SearXNG returned HTTP 403" on test | Your instance has JSON output disabled, or a fronting proxy is blocking unauthenticated requests. Set an **API Key** or relax the proxy rule. |
| "SearXNG returned HTTP 429" | Rate-limited. If you're testing against a public instance, switch to a self-hosted one. |
| "Tavily returned HTTP 401" | The API key is missing, invalid, or was entered under another provider. Select Tavily and save the correct key. |
| "DeepSeek returned HTTP 401" | Select DeepSeek and save a valid DeepSeek API key. |
| "DeepSeek returned HTTP 402" | Your DeepSeek account needs additional balance. |
| "DeepSeek returned HTTP 429" | Your DeepSeek account has hit its search rate limit. Wait before retrying. |
| "DeepSeek search queries must be at most 128 Unicode characters" | Shorten the query, including any search operators. Lumiverse preserves queries rather than silently truncating them. |
| Tool never gets called by the Council | The member needs the tool explicitly checked. The model also won't call it for questions it can answer from the current chat — that's by design. |
| Empty results despite a working query in your browser | Your engine allowlist is too narrow, or your SearXNG instance has those engines disabled. Clear the **Engines** field and retest. |
| Pages return as `Fetch note: …` instead of content | The page blocks scraping (bot protection, login walls, JS-only rendering). The snippet from SearXNG is still included. |

If you're the owner, the **API URL** can be a local address like `http://localhost:8080`, so SearXNG can run next to Lumiverse.

## Next

- [Council Tools](../council/council-tools.md)
