---
status: guide
title: Ask for help with a Diagnostics report
---

# Ask for help with a Diagnostics report

**Settings → Diagnostics** shows what Lumiverse is running on: its version, your computer, your browser and your extensions. When something goes wrong and you ask for help, a Diagnostics report gives the helper the facts they'll ask for first.

---

## <span class="lv-num">1</span> Open Diagnostics

Click the **gear** at the bottom of the drawer's tab column to open **Settings**, then click **Diagnostics** in the list on the left.

## <span class="lv-num">2</span> Copy the report

Click **Copy Report** at the top right. The report is copied as text, ready to paste into a message or a bug report.

![Settings open on Diagnostics, showing the Backend and Frontend sections, with the Copy Report button circled](../assets/guides/reference/diagnostics.webp)

!!! success "You're done when"
    You paste the report somewhere and it starts with **Diagnostics Report**.

The refresh button next to **Copy Report** checks everything again, for example after you restart the server.

!!! note "What the report includes"
    The report lists versions, your operating system, your computer's name (**Host**), processor, memory and storage use, your browser and any features it lacks, and your installed extensions. It doesn't include your chats, characters or API keys. Read it before you post it publicly.

---

## What each section shows

| Section | What it tells you |
|---|---|
| **Backend** | The Lumiverse server: **Version**, **Branch**, **Commit**, **Runtime** (Bun version), **OS**, **Host**, **CPU**, **RAM** and **Storage**. If it says **Unreachable**, the browser can't reach the server. |
| **Frontend** | The app in your browser: **Version**, **OS**, **Browser**, **Same Host** (whether the browser runs on the same machine as the server) and **Browser Features**. A feature shown as unsupported can explain why something doesn't work in that browser. |
| **Extensions** | Each installed extension, and whether it's **Enabled** or **Disabled**. |
| **Data Maintenance** | **Reattribute** matches your messages to your personas by name. Useful for chats imported from SillyTavern that show the wrong persona. |
| **PWA Capabilities** | Checks for push notifications and the home-screen app, with a **Delayed Push Test**. See [Notifications](../settings/push-notifications.md). |

!!! docs "Want the details?"
    - [Recent Requests](../settings/request-history.md): what Lumiverse sent to the AI and what came back.
    - [Keyboard Shortcuts](keyboard-shortcuts.md)
    - [Glossary](glossary.md): words like *preset*, *swipe* and *lorebook* in plain terms.
