---
status: guide
title: Install on an Android phone
---

# Install on an Android phone

You can run Lumiverse on an Android phone or tablet, with no computer. It runs inside **Termux**, a free app that gives you a command line on Android. You type a few commands, and Lumiverse does the rest.

If Lumiverse already runs on your computer and you only want to use it from your phone, use [Tailscale](tailscale.md) instead. It's easier.

---

## <span class="lv-num">1</span> Install Termux

Install Termux from [F-Droid](https://f-droid.org/en/packages/com.termux/) or the [official Termux GitHub releases](https://github.com/termux/termux-app/releases). On the F-Droid page, **Download APK** installs Termux directly; you don't need the F-Droid app.

!!! warning "Use one source"
    Install Termux and any Termux add-ons from the same place. See the [Termux installation notes](https://github.com/termux/termux-app#installation).

## <span class="lv-num">2</span> Update Termux

Open Termux and run these commands one at a time. Wait for each one to finish before typing the next, and answer **Y** when it asks.

```bash
pkg update
pkg upgrade
pkg install git nodejs-lts nano
```

If it can't reach the download server, run `termux-change-repo`, pick another mirror, and try again.

## <span class="lv-num">3</span> Download and start Lumiverse

```bash
cd ~
git clone https://github.com/prolix-oc/Lumiverse.git
cd Lumiverse
chmod +x start.sh
./start.sh
```

The start script notices it's in Termux and installs what it needs. The first run takes a while. Then it asks a few questions:

- **Username and password** for your Lumiverse account. The username defaults to `admin`. The password needs at least 8 characters.
- **Port**: press Enter to keep the default, `7860`.
- **Extension storage** and **disk health checks** are optional. Press Enter to accept the defaults.

## <span class="lv-num">4</span> Open it in your browser

Open your phone's browser and go to `http://localhost:7860` (or the port you chose). Sign in with the account you just made.

![Lumiverse open in a phone browser, showing the home screen with one recent chat](../assets/guides/getting-started/android-home.webp)

!!! success "You're done when"
    You see the Lumiverse home screen in your phone's browser.

Keep Termux running in the background while you use Lumiverse. Android's battery saver can stop it, so if Lumiverse stops loading, switch back to Termux.

---

## Open it again later

In Termux, run:

```bash
cd ~/Lumiverse
./start.sh
```

You don't need to download it again. To update, see [Updating](../reference/advanced-install.md#updating).

<details markdown>
<summary>Optional: shorter commands</summary>

If you use Termux's default Bash shell, open its configuration:

```bash
nano ~/.bashrc
```

Add these lines once:

```bash
alias lumi='cd ~/Lumiverse && ./start.sh'
alias lumiup='cd ~/Lumiverse && git pull --ff-only && ./start.sh -b'
```

Save with **Ctrl+X**, **Y**, then **Enter**, and reload:

```bash
source ~/.bashrc
```

Then type `lumi` to start Lumiverse, or `lumiup` to update and restart it. Change the paths if you put Lumiverse somewhere else.

</details>

## If setup fails

See [Termux Troubleshooting](../reference/termux-troubleshooting.md) for runtime errors, build failures, the Ubuntu/proot-distro fallback, and reinstalling while preserving data.

## Next guide

[Find your way around](interface-overview.md)  
The first of the beginner guides. It shows where things are and which tabs matter first, then the next ones walk you to your first chat.

!!! docs "Want the details?"
    - [Fix Termux problems](../reference/termux-troubleshooting.md): runtime errors, build failures, the Ubuntu fallback, and reinstalling while keeping your data.
