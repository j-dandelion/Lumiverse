---
status: guide
title: Keep Lumiverse up to date
---

# Keep Lumiverse up to date

Lumiverse gets new features and fixes often. Updating takes a couple of minutes and keeps all your characters, chats and settings. How you update depends on how you installed it.

**Before you start:** a backup is a good idea before any update. [Back up your Lumiverse](../data-portability/index.md) shows how.

---

## <span class="lv-num">1</span> Update from inside Lumiverse

This works if you installed with the start script and started Lumiverse with it. You need the account you made when you set up Lumiverse (the owner).

1. Open **Settings** (the gear icon) and choose **Operator**.
2. Click **Check for Updates**. If there's something new, the panel says how many updates are waiting.
3. Click **Apply Update**, then **Update & Restart**.

Lumiverse downloads the update, rebuilds itself and restarts. The page says **Reconnecting to server...** and comes back by itself when it's done.

## <span class="lv-num">2</span> If you installed another way

=== "Desktop app"

    Click the Lumiverse icon in the menu bar (macOS) or the tray (Windows, Linux) and choose **Desktop Updates → Check for Desktop Updates**. If a new version is ready, choose **Install Desktop Update…** in the same menu, then **Update and restart**.

=== "Android (Termux)"

    In Termux, stop Lumiverse (press **Ctrl** + **C**; the Termux keyboard row has **CTRL**), then run:

    ```bash
    cd ~/Lumiverse && git pull --ff-only && ./start.sh -b
    ```

=== "Command line"

    Stop Lumiverse, then run these in the Lumiverse folder:

    ```bash
    git pull
    ./start.sh --build
    ```

    On Windows, use `.\start.ps1 -Build` instead of the second line.

!!! success "You're done when"
    Lumiverse opens again and you're still signed in, with your chats where you left them. **Settings → Operator** shows the new **Version**.

    The Operator buttons do nothing, or the panel says the runner isn't available? Lumiverse was started without its updater. Use the **Command line** tab above.

---

## Next guide

[Find your way around](interface-overview.md)  
Lumiverse is set up. The beginner guides start here: where things are and which tabs matter first.

!!! docs "Want the details?"
    - [Advanced install & hosting](../reference/advanced-install.md#updating): updating Docker installs, and switching between the `main` and `staging` versions.
    - [Desktop app settings](desktop-app-settings.md): the tray menu and the two kinds of desktop update.
