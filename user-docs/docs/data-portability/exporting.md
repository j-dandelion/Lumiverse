---
title: Exporting Your Data
---

# Exporting Your Data

*New to backups? Start with the guide: [Back up your Lumiverse](index.md).*

Exporting saves your whole account into one `.lvbak` file. Keep it as a backup, or import it into another Lumiverse.

---

## Where it is

**Where:** **Settings → Data** → **Export your data** → **Download archive**. The options in that card are explained under [Choosing What to Include](#choosing-what-to-include).

Your browser saves a file named `lumiverse-{your-username}-{YYYY-MM-DD}-{HHMMSS}.lvbak` — the timestamp makes successive backups sort chronologically.

The archive streams directly to your downloads folder while the server is still producing it; you never wait for the whole file to be assembled first. Progress is shown in the panel: `Exporting messages…`, `Bundling files…`, etc.

---

## What's in an archive

An archive is a `.lvbak` file (a ZIP file with a different ending). It holds everything tied to your account:

| Domain | What's included |
|--------|----------------|
| **Characters** | Cards, avatars, alternate greetings, expressions, gallery images, tags |
| **Chats** | Every message, swipe, branch, group chat metadata, message breakdowns |
| **Personas** | All personas, pronouns, attached world books, persona–character bindings |
| **World Books** | Books and entries with full settings (sticky, cooldown, regex, groups, vectorization status) |
| **Presets** | Chat presets, image-gen prompt presets, prompt blocks, samplers |
| **Connections** | LLM, image-gen, TTS, STT connection profiles (without API keys — see below) |
| **Memory Cortex** | Entities, relations, consolidations, font colors, vaults, interlinks |
| **Databanks** | Knowledge banks, documents, chunks |
| **Packs** | Lumia, Loom, and tool packs — both user-authored and downloaded |
| **Theme Assets** | Bundles, custom CSS, wallpapers |
| **Settings** | Every preference — display, chat behavior, voice, push, extensions |
| **Spindle Extensions** | User-installed extensions and their enclave-stored preferences |
| **Notification Sound** | The custom completion sound, if you've uploaded one |
| **Images** | Every uploaded image *plus* its pre-generated thumbnails (no re-processing on import) |

Optionally, you can include:

- **Vector embeddings** — restores instant search/RAG/memory cortex retrieval without waiting for re-vectorization
- **API keys and secrets** — encrypted with a one-time decryption ticket (see [API keys & tickets](api-keys-and-tickets.md))

---

## What's left out

These never leave your instance:

- **API keys at rest** — unless you opt into the decryption-ticket flow
- **Web Push subscriptions** — they're tied to specific browser/device pairs and are useless elsewhere
- **System / auth tables** — your account row, sessions, OAuth tokens
- **Operator-installed extensions** — only user-installed ones travel
- **Runtime caches** — query vector cache, embedding cache (regenerated on demand)
- **CharacterLibrary migration sources and receipts** — download the original ZIP separately; imported native data is included

---

## Which page you need

| Use Case | Read |
|----------|------|
| Moving to a new server / fresh install | [Exporting your data](exporting.md) → [Importing an archive](importing.md) |
| Importing a SillyTavern CharacterLibrary bundle | [Migrating from CharacterLibrary](character-library.md) |
| Periodic backup | [Exporting your data](exporting.md) (run on a schedule) |
| Migrating between two of your own accounts | Export from source → Import into target |
| Including API keys for a true 1:1 restore | [API keys & tickets](api-keys-and-tickets.md) |
| Sharing one character, lorebook or preset | Use that item's own export. Data Portability is for the whole account. |

!!! tip "Archives are forever"
    Archives never expire and have no time-bound license. You can store a `.lvbak` for years and restore it into any compatible Lumiverse instance. The same applies to decryption tickets — they have no TTL.

---

## Choosing What to Include

### Vector Embeddings

| Choice | Effect |
|--------|--------|
| **On** (default) | Archive bundles a per-user slice of the LanceDB vector store. On import, if the target instance has the **same embedding provider + model + dimension**, vectors restore instantly. Mismatches fall back to re-vectorization. |
| **Off** | Smaller archive. On import, every chunk is marked for re-vectorization and gets re-embedded in the background once an embedding provider is configured. |

Most archives are 100–500 MB without vectors. Adding vectors typically doubles that.

### API Keys & Secrets

This is a separate workflow with its own decryption-ticket file. See [API keys & tickets](api-keys-and-tickets.md) for the full details.

If you don't check this box, **no encrypted secrets travel** — you'll re-enter API keys after importing.

---

## What the Archive Contains

Inside the `.lvbak` (it's a ZIP file — you can open it with any zip utility to inspect it):

```
manifest.json              Producer + version + embedding config + archive id
database/                  One NDJSON per user-owned table
settings-values/           Large settings, including saved themes with embedded assets
files/
  images/                  Original uploaded images
  thumbnails/              Pre-generated 300px and 700px WebP thumbnails
  avatars/                 Character + persona avatar files
  databank/                Databank documents (PDFs, txt, md, etc.)
  theme-assets/            Theme bundle files (fonts, images, CSS)
  notification-sounds/     Your custom completion sound
  extension-storage/       Persistent extension files (only when selected)
lancedb/                   Vector embeddings (only when "Include vectors" was on)
secrets/                   Encrypted API keys (only with the ticket flow)
manifest-stats.json        Trailing row counts and skipped-file report
```

Thumbnails are included **as-is**, so character galleries appear instantly on the target instance instead of waiting for Sharp to regenerate them.

Large saved-theme libraries are included automatically. Import new backups into an up-to-date Lumiverse instance; older versions may report that the backup schema is newer than they support. Existing backups remain importable.

**Include extension files and persistent data** is off by default. Enable it to back up files belonging to your account, including per-user data from shared extensions and storage used by extensions you installed. Existing extension preferences in account settings are always included. Shared operator storage and temporary `.ephemeral` directories are excluded.

On import, extension files are placed under your destination account and existing files are preserved. Reinstall the matching extensions if needed; extension code and permission grants are not bundled. Secure Enclave credentials are included separately by **Include API keys & secrets**, whether or not extension files are selected.

---

## Streaming and Performance

The export streams from disk straight into your download. The server never holds the full archive in memory, so even multi-gigabyte exports (10k+ messages, large galleries, vectors) finish without bogging down your other Lumiverse activity.

If you're going through nginx / NPMPlus / a reverse proxy and downloads feel slow (~30–40 Mbps when your line is much faster), the proxy is most likely buffering the response. See the [troubleshooting note](#slow-downloads-through-a-reverse-proxy) below.

### Slow Downloads Through a Reverse Proxy

Lumiverse sets the `X-Accel-Buffering: no` header on export responses, which nginx-family proxies honor automatically. If your proxy ignores it (custom config, very old version), add this to the proxy host's Advanced tab:

```nginx
proxy_buffering off;
proxy_request_buffering off;
proxy_max_temp_file_size 0;
proxy_http_version 1.1;
proxy_set_header Connection "";
proxy_set_header Accept-Encoding "";
gzip off;
proxy_read_timeout 600s;
proxy_send_timeout 600s;
client_max_body_size 0;
```

---

## Tips & Caveats

!!! tip "Re-exports are cheap"
    Each export generates a fresh archive with its own UUID. There's no penalty for running an export weekly — old archives stay valid forever and can be restored alongside newer ones (the importer's merge policy handles overlap gracefully).

!!! tip "Use the timestamp to find recent backups"
    Filenames include `YYYY-MM-DD-HHMMSS` so `ls -lt` (or a Finder sort by name) lines them up chronologically.

!!! warning "Same-account re-imports replace nothing"
    The import side merges by ID and skips conflicts. Restoring a backup into the **same** account doesn't roll the account back to that snapshot — it adds back anything you've deleted since, but doesn't undo edits to surviving rows. For a true rollback, restore into a fresh account.

!!! warning "Some secrets may be skipped"
    If a row in your `secrets` table can't be decrypted (legacy data, identity-key drift, manual inserts), the export panel shows a yellow "secrets could not be decrypted" notice with the affected key names. The export completes; the affected secrets are simply omitted.
