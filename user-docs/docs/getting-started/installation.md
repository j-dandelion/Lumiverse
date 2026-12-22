---
status: guide
title: Install Lumiverse
---

# Install Lumiverse

Lumiverse runs on your own computer (or phone, or server) and you use it in your web browser. Installing it takes a few commands. You don't need to install anything else first: the start script fetches what it needs.

**You'll need:**

- A Windows, macOS or Linux computer
- An account with an AI provider, such as OpenAI, Anthropic, Google or OpenRouter. You'll connect it after installing.

On an Android phone? Follow the [Android walkthrough](android-installation.md) instead.

Is the command line scary? Try the [Desktop app](desktop-tray.md) instead.

---

## <span class="lv-num">1</span> Get Git

Git downloads Lumiverse and keeps it up to date.

=== "Windows"

    Open **PowerShell** (search for it in the Start menu) and run:

    ```powershell
    winget install --id Git.Git -e --source winget
    ```

    Then close PowerShell and open it again so it finds Git. If `winget` doesn't work, download the installer from [Git for Windows](https://gitforwindows.org/).

=== "macOS"

    Open **Terminal** and run:

    ```bash
    git --version
    ```

    If it prints a version number, you already have Git. If a window asks to install developer tools, click **Install** and wait for it to finish.

=== "Linux"

    Install Git with your package manager. For example, on Ubuntu or Debian:

    ```bash
    sudo apt install git
    ```

## <span class="lv-num">2</span> Download Lumiverse

This makes a `Lumiverse` folder in your home folder.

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
    You can sign in and see the Lumiverse home screen. Next, [connect an AI model and send your first message](first-steps.md).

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

## Back up your data

Everything you make in Lumiverse lives in the `data` folder inside `Lumiverse`. That includes your chats, characters and the key that unlocks your saved API keys. Copy that folder somewhere safe now and then.

---

## Other ways to install

<div class="lv-cards" markdown>

- **[Desktop app (experimental)](desktop-tray.md)**

    An installer for Windows, macOS and Linux with Lumiverse built in. No command line needed, but it's still in testing.

- **[Android phone](android-installation.md)**

    Run Lumiverse on your phone with the free Termux app.

- **[Docker, servers and NAS](../reference/advanced-install.md#docker)**

    Ready-made Docker images, plus custom domains, HTTPS and start-up options.

- **[Use it from your phone](tailscale.md)**

    Already running Lumiverse on a computer? Reach it from anywhere with Tailscale.

</div>

## Coming from SillyTavern?

Lumiverse can copy over your characters, chats, lorebooks and personas. See [Migrating from SillyTavern](../reference/advanced-install.md#migrating-from-sillytavern).

## Something went wrong?

Check [Troubleshooting](../reference/troubleshooting.md). On Android, see [Termux Troubleshooting](../reference/termux-troubleshooting.md).
