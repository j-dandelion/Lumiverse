---
title: Illarin
---

# Illarin

*Getting your first preset from Illarin? Follow the guide: [Try out popular presets](../presets/try-new-presets.md).*

Illarin is a website for sharing Lumiverse things: characters, lorebooks, presets, themes, packs and extensions. Link your Lumiverse to it once, and you can send what you find there straight into your Lumiverse.

---

## Link your Lumiverse

1. Open **Settings → Illarin**.
2. Leave **Illarin URL** as `https://illarin.com` and give your Lumiverse an **Instance Name**, like "Home PC".
3. Click **Link**.
4. Lumiverse shows a code and opens Illarin's approval page. Sign in there if asked.
5. Check that the code on the page is the same, then approve.

If the page doesn't open, use **Open Illarin approval page** next to the code. If you're on a different device from the one running Lumiverse, you may get a device code to type on Illarin instead.

!!! warning "Only approve codes you started"
    The code on Illarin must match the one in your Settings. If it doesn't, or you didn't click **Link**, decline.

Once linked, the panel says **Linked** with your instance name.

## Choose permissions

Illarin's approval page asks about two permissions. Both start unticked:

- **work:receive** lets things you send from Illarin arrive in your Lumiverse. You need this one to install anything.
- **library:sync** tells your Illarin account which presets and extensions you have, so it can spot updates. Optional.

If you change these later on Illarin, click **Refresh permissions** in Lumiverse.

---

## Status

The panel shows your **Instance ID**, **Granted permissions**, **Send pickup** (whether Lumiverse is checking for things you sent) and **Declared version**.

---

<details markdown>
<summary>Receiving extensions</summary>

Owners and admins can receive Spindle extensions sent from Illarin. The first install is **disabled**. Review its requested permissions in **Extensions** before its first run. If it requests **Run native programs on this server**, you can leave that permission off and still enable the extension. Updates keep the extension's enabled state, previously granted permissions, and stored data. New permissions require a separate approval. A send cannot overwrite an extension from a different Illarin work or another source; remove the other extension yourself if you want to install it instead. A takedown notice is shown on the extension and does not disable it automatically.

Extension creators can publish an archive on Illarin, then optionally connect a public GitHub repository using a `.illarin-proof` file on its default branch. Illarin imports eligible GitHub releases and serves the archive unchanged; publishing never grants an app permission to install or run it. See Illarin's **Extension publishing** guide for release-source and prerelease options.

</details>

<details markdown>
<summary>Preset updates</summary>

Sending a newer release of an installed Illarin preset updates the same preset in place. Your sampler overrides, custom request body, and compatible prompt-variable selections are retained. Bundled regexes from older releases remain disabled in folders marked with their release number; sending the same release again replaces only that release's regexes.

Illarin's release number tracks updates independently of the preset creator's version label. Lumiverse displays both when they differ. With **library:sync** enabled, preset installs, updates, and removals are reported for your connected installation.

</details>

<details markdown>
<summary>More on permissions</summary>

Lumiverse requests two optional permissions. Both start unchecked on Illarin's approval screen; choose which to grant:

- **work:receive** — lets works you send from Illarin arrive in this installation, including extensions when extension installation is available.
- **library:sync** — reports installed Illarin presets and extensions and their release numbers to your Illarin account so it can detect updates. Declining this does not prevent receiving works.

You can change grants in your Illarin account settings without reconnecting. Click **Refresh permissions** in Lumiverse after changing them. If a needed grant is turned off, collection stops rather than retrying a forbidden request.

</details>

---

## Unlink

Click **Unlink from Illarin**. This only removes the link on your side, so also remove the connected app in your Illarin account settings.

<details markdown>
<summary>Privacy</summary>

Credentials are encrypted at rest and sent only to the exact Illarin server you connected. They are excluded from exports and backups. Illarin library reports contain installed work IDs and versions, not chats or messages; you can decline `library:sync` independently of receiving works.

Do not run two copies of one Lumiverse data directory at the same time, including while upgrading: they could both try to rotate the same refresh token. If you clone an installation, disconnect Illarin in the clone before using it and connect the clone independently.

</details>
