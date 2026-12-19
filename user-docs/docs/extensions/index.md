---
title: Extensions
---

# Extensions

**Extensions** add features to Lumiverse that other people have built: new tabs, buttons, macros, voices, tools and more. They're managed in the **Extend** tab of the drawer. (Lumiverse's extension system is called **Spindle**.)

Each extension runs in its own sandbox, and can only touch your data if you give it permission.

!!! tip "You don't need any to start"
    Lumiverse works fine without extensions. Install one when it does something you want.

---

<details markdown>
<summary>What extensions can do</summary>

- Add custom panels, dock widgets, float widgets, and input-bar buttons
- Define new macros for use in presets
- Intercept and modify prompts, raw templates, or world-info injections before generation
- Listen to events (messages, generation lifecycle, tool invocations, generation parameters)
- Read and write persistent and ephemeral storage (with per-extension quotas)
- Access the LLM generation pipeline (raw, batch, streaming, dry-run, observe)
- Register embedding, text-to-speech, speech-to-text, and sidecar providers that appear in Lumiverse's native settings
- Use the host speech-to-text API, including bundled on-device Whistle, with the `media` permission
- Speak text or chat messages through your TTS connections with the `media` permission
- Register **council tools** that show up in the Lumia Council
- Register **command palette** entries scoped to global, chat, character, or landing contexts
- Open **modal dialogs** (confirm, text input, custom) using Lumiverse's shared component library
- Apply theme overrides and asset bundles
- Send push notifications
- Read the user's configured web-search provider (read-only)
- Read and change characters, chats, personas, presets, world books, regex scripts, databanks and memories, each with its own permission

</details>

---

## Installing Extensions

!!! warning "Trust model"
    Extensions run real code on your server. Only install extensions from sources you trust — installing one is equivalent to running arbitrary code on your machine. Privileged permissions (see below) require explicit admin approval before they take effect.

1. Open the **Extend** tab in the drawer.
2. Click **Add Extension** at the top.
3. Paste the extension's GitHub address into **GitHub repo URL...** under **Install from Source**. If the project has more than one branch, a **Branch** menu appears; leave it on **Default** unless you were told otherwise.
4. Click **Install from Source**.
5. A new extension starts switched off. Click **Enable** on its card, and turn on any permissions it needs under **Permissions**.

!!! success "You're done when"
    The extension's card says **Enabled**, and its feature shows up (for example, a new tab in the drawer).

**Owners and admins only:** **Import Local** loads extensions placed in `data/extensions/` on the server, which is handy for development or for shipping extensions with a Docker image.

### Updating Extensions

Each extension's card has an **Update** button that downloads the latest version and rebuilds it. **Update All** at the top does this for every extension installed from GitHub, one at a time. Switched-off extensions are updated too, and stay off.

Illarin extension deliveries require a local owner or administrator. An update must come from the Illarin server recorded at install time. Older Illarin installs without a recorded server stay available. Back up your extension data before reinstalling one from a trusted Illarin server to restore updates.

### Install Scope

Extensions can be installed at two scopes:

| Scope | Who Installs | Visibility |
|-------|--------------|------------|
| **Operator** | Owner / admin accounts | Available to every user on the instance |
| **Personal** | Any user | Only visible to the user who installed it |

The scope is decided at install time based on who's installing.

---

## Managing Extensions

On each extension's card in the **Extend** tab:

- **Enable** / **Disable**: switch it on or off without removing it.
- **Settings**: the extension's own settings, if it has any.
- **Permissions**: a switch for each permission it asked for. **Enable All** turns them all on.
- **Update**: get the latest version and rebuild it.
- **Restart**: restart the extension if it's stuck.
- **Remove extension**: uninstall it, with its saved data and permissions.

Use **All**, **Active**, **Inactive**, and **Updates** above the installed list to filter extensions. Active and Inactive follow the enable toggle, including enabled extensions whose workers are stopped or have errors. Counts cover the installed list before search; search and sorting apply within the selected filter in both card and list views.

**Updates** shows notices from the existing update monitor. Automatic detection currently checks enabled, git-sourced extensions only, excluding development-mode extensions. Disabling an extension clears its notice, and enabling it schedules a new check. Disabled extensions can still be updated with **Update** or **Update All**.

Manual dragging is available when **All** is selected and search is empty. **Show all extensions** in an empty result clears both controls and restores the full list.

---

## Permissions

Every extension declares the permissions it needs in its manifest. Lumiverse splits them into two tiers:

Turning off a permission records your decision across extension updates, restarts, and re-enables. Turn it back on under **Permissions** to restore it.

### Auto-Granted (non-privileged)

These are granted automatically at install time. They're the building blocks for benign extensions that only add UI or react to events.

| Permission | What It Grants |
|------------|----------------|
| `ui_panels` | Mount drawer tabs, dock panels, float widgets, input-bar actions, app mounts |
| `tools` | Register council/agent tools and receive `TOOL_INVOCATION` events |
| `ephemeral_storage` | Use the ephemeral storage tier (quota- and TTL-managed) |
| `event_tracking` | Track, query, and replay generation events |
| `chat_mutation` | Hide / unhide messages and perform bulk mutations on the *current* chat |
| `generation_parameters` | Read the generation parameters used for the latest call |
| `memories` | Read memory cortex entities, relationships, and chunks |
| `oauth` | Run an OAuth flow on behalf of the user (provider-scoped) |

### Privileged (admin approval required)

These can read sensitive data, modify pipeline behavior, or reach outside the sandbox. They are listed on install but only take effect after an admin explicitly toggles them on.

| Permission | What It Grants |
|------------|----------------|
| `generation` | Run the generation pipeline directly (raw / quiet / batch / stream) |
| `interceptor` | Modify the assembled prompt and inject parameters before the LLM call |
| `macro_interceptor` | Transform raw macro templates before parsing |
| `context_handler` | Contribute additional context blocks during prompt assembly |
| `cors_proxy` | Make HTTP requests through the server (bypassing browser CORS) |
| `app_manipulation` | Apply theme variable overrides and other app-wide UI changes |
| `push_notification` | Send push notifications to the user |
| `image_gen` | Drive the image-generation pipeline |
| `images` | Read and write the user's stored images |
| `media` | Use media conversion, host speech-to-text and text-to-speech; recording also requires microphone permission |
| `web_search` | Read the user's configured web-search provider |
| `characters` | Read and write character cards |
| `chats` | Read and write chats and chat metadata |
| `presets` | Read and write prompt presets |
| `world_books` | Read and write world books |
| `regex_scripts` | Read and write regex scripts |
| `databanks` | Read and write databank documents |
| `personas` | Read and write user personas |
| `providers.embedding.register` | Register an embedding provider for the extension's installation scope |
| `providers.tts.register` | Register a text-to-speech provider for the extension's installation scope |
| `providers.stt.register` | Register a speech-to-text provider for the extension's installation scope |
| `providers.sidecar.register` | Register a sidecar provider for the extension's installation scope |
| `native_execution` | Launch programs on the server with the Lumiverse service account's access |

!!! warning "Running native programs"
    An extension with **Run native programs on this server** can start a headless browser or another program. Its runner can access files and network services available to the Lumiverse service account. Grant this only to extensions and dependencies you trust. **Enable All** leaves it unchecked until you explicitly allow it. Revoking the grant stops managed sessions, while independent programs and changes already made can outlast revocation.

!!! tip "Why two tiers?"
    Auto-granted permissions cover surface area an extension needs just to *exist* (UI mounts, ephemeral storage, event tracking). Privileged permissions touch user data, the network, or the prompt pipeline — Lumiverse keeps them off by default so a misbehaving or compromised extension can't silently exfiltrate or rewrite content.

## Extension-Provided AI Providers

An extension can contribute providers to four native Lumiverse systems:

| Provider Kind | Where It Appears |
|---------------|------------------|
| **Embedding** | **Settings → Embeddings** |
| **Text-to-Speech** | **Settings → Voice** and TTS connection selectors |
| **Speech-to-Text** | **Settings → Voice** and STT connection selectors |
| **Sidecar** | Memory Cortex and other sidecar connection selectors |

These providers follow their effective registration scope. A user-scoped provider is visible only to that user, while a system-scoped provider can be offered instance-wide. Each registration permission is privileged and must be explicitly approved after installation. Updating an older provider extension may therefore require granting its new `providers.*.register` permission before its provider appears again.

### Broker URLs and Credentials

Some provider extensions declare a **broker URL**: a fixed external HTTP endpoint that Lumiverse calls on the extension's behalf. Lumiverse can attach an extension-scoped credential at request time without exposing that secret to the extension worker.

Owners control which destinations are permitted under **Settings → Operator → Approved Broker Origins**:

- Enter a complete origin such as `https://broker.example.com` or `https://broker.example.com:8443`.
- The scheme, host, and port must match. URL paths are not entered in this list.
- An empty list permits broker registration for any public HTTP or HTTPS origin.
- Private, loopback, link-local, and metadata-network destinations remain blocked by Lumiverse's request protections.
- Adding an origin only permits it. It does not install an extension, create a provider, or contact that service by itself.

!!! warning "Prefer a narrow allowlist"
    If you use broker-backed provider extensions, list only the origins you trust. An empty allowlist is intentionally permissive for compatibility.

---

## Manifest Capabilities

Separate from runtime permissions, an extension's manifest can declare **capabilities** that bypass install-time code-pattern scans:

| Capability | Meaning |
|------------|---------|
| `dynamic_code_execution` | Author is intentionally using `eval` / the `Function` constructor (e.g. for safe expression evaluators) |
| `base64_decode` | Author is intentionally using base64-decoded payloads (e.g. embedded assets) |

These do not grant any runtime privilege — they just tell the installer's scanner "yes, I really mean this." Without the declaration, the installer flags the pattern and refuses to install.

---

## UI Extension Points

Extensions can mount UI in several surfaces. Each surface has both per-extension caps and global caps so a single extension can't crowd the workspace.

| Surface | Per Extension | Global | Notes |
|---------|:---:|:---:|-------|
| **Drawer tabs** | 4 | 8 | Full panels in the drawer, with title, short name, icon, badge, keywords |
| **Dock panels** | 1 per edge | 2 per edge | Edges: top, bottom, left, right |
| **Float widgets** | 2 | 8 | Free-floating panels; can be fullscreen, snap to edges, or chromeless |
| **Input-bar actions** | 4 | 12 | Buttons next to the chat input action bar |
| **App mounts** | 1 | 4 | Full-page or overlay mounts; positions: start, end, app-overlay |
| **Command palette entries** | unlimited | — | Scopable: global / chat / chat-idle / landing / character |
| **Modals** | up to 2 stacked | — | `open`, `confirm`, `textInput`, or custom content |

Extensions can also mount native Lumiverse form components (text inputs, selects, combos, sliders, date/time pickers, color pickers) inside their own panels via the Components API, so they don't have to reimplement the design system from scratch.

---

## For Developers

If you want to build your own extensions, see the [Spindle developer docs](https://docs.lumiverse.chat){:target="_blank"} for the full API reference, including the manifest schema, RPC bridge, storage tiers, generation APIs, and example extensions.
