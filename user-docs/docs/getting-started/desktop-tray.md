---
status: guide
title: Install the Desktop app
---

# Install the Desktop app

**Lumiverse Desktop** is an app for macOS, Windows and Linux. It has Lumiverse built in, so you don't need the command line: install it, open it, and create your account. A small icon in the menu bar (macOS) or tray (Windows, Linux) lets you start and stop the server and check for updates.

!!! warning "Experimental"
    The desktop app is new. If something doesn't work, the [command-line install](desktop-installation.md) is the tried-and-tested way.

---

## <span class="lv-num">1</span> Download it

Get the installer for your computer from the official [Lumiverse releases](https://github.com/prolix-oc/Lumiverse/releases):

| Computer | File |
|---|---|
| Mac (Apple Silicon or Intel) | `.dmg` |
| Windows (x64 or ARM64) | `.exe` |
| Linux (x86_64 or aarch64) | `.AppImage` |

The app includes everything Lumiverse needs, so you don't install Bun, Git or anything else.

## <span class="lv-num">2</span> Install and open it

- **Mac:** open the `.dmg` and drag Lumiverse into Applications.
- **Windows:** run the `.exe`. Windows may warn that the app is unrecognized; only continue if you downloaded it from the official releases page. Windows needs WebView2, which most PCs already have.
- **Linux:** make the file runnable and start it:

    ```sh
    chmod +x Lumiverse*.AppImage
    ./Lumiverse*.AppImage
    ```

    If it complains about FUSE, run `APPIMAGE_EXTRACT_AND_RUN=1 ./Lumiverse*.AppImage` instead. On GNOME, the tray icon needs an AppIndicator extension.

## <span class="lv-num">3</span> Choose how to connect

The first time it opens, the app asks which Lumiverse to use:

| Choice | Pick it when |
|---|---|
| **Built-in server** | You're new. The app runs Lumiverse for you. Create your account in the setup window. |
| **Existing checkout** | You already installed Lumiverse with the start script and want to keep using that data. Pick its folder (the one with `scripts/runner.ts`). This needs Bun installed. |
| **Remote instance** | Lumiverse runs on another computer or server. Enter its `https://` address and sign in. That server needs HTTPS set up first. |

You can change this later under **Browser → Instance Connection…** in the tray menu.

!!! success "You're done when"
    Lumiverse opens in the app's window and you can sign in.

    Didn't work? The [command-line install](desktop-installation.md) is the tried-and-tested way, and works on the same computer.

---

## Next guide

[Find your way around](interface-overview.md)  
The first of the beginner guides. It shows where things are and which tabs matter first, then the next ones walk you to your first chat.

!!! docs "Want the details?"
    - [Desktop app settings](desktop-app-settings.md): the tray menu, updates, remote instances, Linux graphics fixes and screen capture for extensions.
