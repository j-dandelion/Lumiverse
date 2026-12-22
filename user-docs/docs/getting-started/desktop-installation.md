---
status: guide
title: Install with the command line
---

# Install with the command line

This is the usual way to install Lumiverse on a Windows, macOS or Linux computer. You download it with Git, start it with the start script, and use it in your web browser. It takes a few commands, and you don't need to install anything else first: the start script fetches what it needs.

**You'll need:**

- A Windows, macOS or Linux computer
- An account with an AI provider, such as OpenAI, Anthropic, Google or OpenRouter. You'll connect it after installing.

Is the command line scary? Try the [Desktop app](desktop-tray.md) instead.

---

## <span class="lv-num">1</span> Get Git

Git downloads Lumiverse and keeps it up to date.

=== "Windows"

    Open **PowerShell** (search for it in the Start menu) and run:

    ```powershell
    winget install --id Git.Git -e --source winget
    ```

    Then close PowerShell and open it again so it finds Git. Check it with `git --version`. If `winget` doesn't work, download the installer from [Git for Windows](https://gitforwindows.org/).

=== "macOS"

    Open **Terminal** and run:

    ```bash
    git --version
    ```

    If it prints a version number, you already have Git. If a window asks to install developer tools, click **Install** and wait for it to finish.

    No window? Install Apple's command-line tools yourself, then run `git --version` again:

    ```bash
    xcode-select --install
    ```

=== "Linux"

    Install Git with your package manager. For example, on Ubuntu or Debian:

    ```bash
    sudo apt install git
    ```

## <span class="lv-num">2</span> Download Lumiverse

This makes a `Lumiverse` folder in your home folder. Use a folder you own and can write to, and keep it out of Windows system folders such as `C:\Windows\System32`.

=== "Windows"

    ```powershell
    cd $HOME
    git clone https://github.com/prolix-oc/Lumiverse.git
    cd Lumiverse
    ```

=== "macOS"

    ```bash
    cd ~
    git clone https://github.com/prolix-oc/Lumiverse.git
    cd Lumiverse
    ```

=== "Linux"

    ```bash
    cd ~
    git clone https://github.com/prolix-oc/Lumiverse.git
    cd Lumiverse
    ```

Already downloaded Lumiverse before? Open PowerShell or Terminal in that folder instead of downloading it again.

## <span class="lv-num">3</span> Start it

=== "Windows"

    ```powershell
    .\start.ps1
    ```

    If PowerShell says running scripts is disabled, run this once, then try again:

    ```powershell
    Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
    ```

    Use PowerShell or Windows Terminal. The old Command Prompt (`cmd`) won't work.

=== "macOS"

    ```bash
    chmod +x start.sh
    ./start.sh
    ```

=== "Linux"

    ```bash
    chmod +x start.sh
    ./start.sh
    ```

The first start takes a few minutes. The script installs Bun (the engine Lumiverse runs on) and everything else it needs, then asks you a few questions:

- **Username and password** for your Lumiverse account. The username defaults to `admin`. The password needs at least 8 characters.
- **Port**: press Enter to keep the default, `7860`.
- **Extension storage** and **disk health checks** are optional. Press Enter to accept the defaults, or type `n` if you'd rather not install the disk health tool.

![The terminal at the end of first-run setup, showing a Setup Complete box with the username, port and data files](../assets/guides/getting-started/first-run-setup.webp)

Keep this window open. Lumiverse runs only while it's open.

## <span class="lv-num">4</span> Open it in your browser

Go to [http://localhost:7860](http://localhost:7860) and sign in with the username and password you just chose.

![The Lumiverse sign-in page with Username and Password boxes and a Sign In button](../assets/guides/getting-started/sign-in.webp)

!!! success "You're done when"
    You can sign in and see the Lumiverse home screen.

    Didn't work? Check that the window from step 3 is still open, and that the address uses the port you picked (`7860` unless you changed it). [Troubleshooting](../reference/troubleshooting.md) covers more.

---

## Starting it again later

Open PowerShell or Terminal, go back to the folder, and run the same start command. You don't need to download or set up again.

=== "Windows"

    ```powershell
    cd $HOME\Lumiverse
    .\start.ps1
    ```

=== "macOS / Linux"

    ```bash
    cd ~/Lumiverse
    ./start.sh
    ```

You can also start it from the `Lumiverse` folder without typing the `cd` line:

- **Windows:** right-click `start.ps1` and choose **Run with PowerShell**. On Windows 11 it may be under **Show more options**. A plain double-click only opens the script in Notepad.
- **macOS:** open Terminal, drag `start.sh` into its window and press **Enter**. Double-clicking it opens a text editor instead.
- **Linux:** some file managers can run `start.sh` when you double-click it or choose **Run as a Program**. If yours opens it in an editor, use Terminal.

Keep the window that opens running. Lumiverse runs only while it's open.

!!! tip "A shortcut on Windows"
    Save these lines in a file called `Start Lumiverse.bat`, for example on your desktop. Double-click it to start Lumiverse. Change the path if you put Lumiverse somewhere other than your home folder.

    ```bat
    @echo off
    cd /d "%USERPROFILE%\Lumiverse" || exit /b 1
    powershell -File .\start.ps1
    pause
    ```

Prefer an app in your menu bar or tray? The [Desktop app](desktop-tray.md) can run the copy you just installed: pick **Existing checkout** when it asks how to connect, or later under **Browser → Instance Connection…**.

## Back up your data

Everything you make in Lumiverse lives in the `data` folder inside `Lumiverse`. That includes your chats, characters and the key that unlocks your saved API keys. Copy that folder somewhere safe now and then.

---

## Next guide

[Find your way around](interface-overview.md)  
The first of the beginner guides. It shows where things are and which tabs matter first, then the next ones walk you to your first chat.

!!! docs "Want the details?"
    - [Advanced install & hosting](../reference/advanced-install.md): [start script options](../reference/advanced-install.md#start-script-options) (build, setup, password reset and more), [switching between `main` and `staging`](../reference/advanced-install.md#switching-branches), custom domains and HTTPS.
    - [Keep Lumiverse up to date](updating.md): updating from inside Lumiverse or the command line.
    - [Use it from anywhere](tailscale.md): reach the Lumiverse on your computer from your phone.
