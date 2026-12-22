---
status: guide
title: Experimental Lumiverse Desktop
---

# Experimental Lumiverse Desktop

**Lumiverse Desktop** is an app for macOS, Windows and Linux. It has Lumiverse built in, so you don't need the command line: install it, open it, and create your account. A small icon in the menu bar (macOS) or tray (Windows, Linux) lets you start and stop the server and check for updates.

!!! warning "Experimental"
    The desktop app is new. If something doesn't work, the [regular install](installation.md) is the tried-and-tested way.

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
| **Remote instance** | Lumiverse runs on another computer or server. Enter its `https://` address and sign in. See [Connect to a remote instance](#connect-to-a-remote-instance). |

You can change this later under **Browser → Instance Connection…** in the tray menu.

!!! success "You're done when"
    Lumiverse opens in the app's window and you can sign in. Next, [connect an AI and start your first chat](first-steps.md).

**Start Local Server at Launch** starts the server when the app opens. **Launch at Login** opens the app when you log in to your computer. Quitting the app stops only the server it started. Closing the app's browser window leaves it running in the tray, and opening Lumiverse Desktop again brings the window back without restarting the server.

<details markdown>
<summary>Feature-branch builds and building from source</summary>

Builds from the [Build Desktop workflow](https://github.com/prolix-oc/Lumiverse/actions/workflows/desktop-build.yml) may only work with an existing checkout, which needs Bun 1.5.0 or later and the checkout's dependencies. Building the app yourself also needs Rust and the native libraries in the [desktop README](https://github.com/prolix-oc/Lumiverse/blob/staging/desktop/README.md#source-build-prerequisites).

Official Linux AppImages include GTK 3, WebKitGTK 4.1 and GStreamer. Don't delete those or swap in WebKitGTK 6.0. A raw binary or a distro package uses your system's matching libraries instead. macOS builds may not be notarized.

</details>

---

## Connect to a remote instance

1. Configure HTTPS for the server. LAN/private IP addresses also require HTTPS;
   HTTP is allowed only for loopback development such as `http://localhost:7860`.
2. Use a certificate chain trusted by both the native desktop client and its
   WebView. The certificate must contain the chosen DNS name or IP address in
   its Subject Alternative Names. Trusting a browser warning alone does not
   configure the native client's certificate trust.
3. Add the exact origin, including a non-default port, under **Settings →
   Operator → Trusted Hostnames**, then restart the server.
4. Choose **Remote instance** under **Browser → Instance Connection…**. Enter
   that origin and save. Use **Browser → Authorize Desktop…** to sign in again.

For example, a server with a trusted certificate for `chat.home.arpa` can
terminate TLS directly:

```dotenv
PORT=7860
LUMIVERSE_TLS_CERT_FILE=/etc/lumiverse/tls/fullchain.pem
LUMIVERSE_TLS_KEY_FILE=/etc/lumiverse/tls/privkey.pem
```

Point `chat.home.arpa` to the server on your LAN, provision a certificate for
that name, and install its issuing CA in each client's trust store if it is
private. Add `https://chat.home.arpa:7860` to Trusted Hostnames, restart, then
select that same origin in Desktop. See [direct HTTPS configuration](../reference/advanced-install.md#direct-tls-and-custom-certificates)
and [Tailscale remote access](tailscale.md) for more setup options.

A reverse proxy may manage TLS instead. Preserve the incoming `Host`. If it
replaces that header, forward `X-Forwarded-Host` and `X-Forwarded-Proto` and set
`TRUSTED_PROXIES` to the proxy IP/CIDR in the backend environment. For a proxy
on the same machine, that might be `127.0.0.1`. These forwarded headers are
needed only when TLS terminates at a configured proxy.

If discovery reports a different OAuth issuer, compare the selected origin
with the advertised issuer. Check Trusted Hostnames and restart the server.
Remove or correct a conflicting `AUTH_BASE_URL` override; it is optional and
selects one canonical auth origin. Desktop keeps certificate validation and
same-origin issuer and endpoint checks enabled.

## Desktop authorization and browser login

The integrated browser's login controls its web session. Desktop separately
uses authorization-code PKCE for native status and integrations. Seeing chats
in the browser does not mean that native authorization completed.

The local authorization window shows progress, **Retry**, **Cancel**, and a
private temporary link to copy manually if no browser appears. Complete
consent in that system browser within five minutes. Retry starts a new attempt;
cancelling or changing instances closes the previous callback listener. No
access token or PKCE verifier is passed into the remote WebView.

The operating system credential store retains the refresh credential. If it is
locked or unavailable, Desktop reports a separate persistence warning: the
current session can work, but a restart may require sign-in again. The tray
restores saved credentials when available. Explicit remote sign-out removes
the saved credential; switching to local retains it.

All accounts can see instance identity and their own role. Server status is
restricted to administrators and owners. Local server and checkout controls
are disabled while a remote instance is selected.

## Menu and updates

- **Start Server / Stop Server** controls Desktop's local server.
- **Browser** opens or closes the integrated browser; the first control switches
  between **Open Integrated Browser** and **Close Integrated Browser** to match
  whether its window is open or minimized. **Reload Integrated Browser**
  refreshes the current page and brings its window forward. The menu also opens
  the system browser, changes the connection and manages desktop authorization.
- **Serving Stats** reports the port, PID, uptime, branch and version when allowed.
- **Serving Stats → Allow Remote Access** lets other devices connect directly
  to the built-in server. Changing it restarts a running server; a stopped
  server stays stopped. The choice persists without repeating setup or changing
  your account, storage or data. It is available after built-in setup and is
  disabled for checkout and remote connections or a launch-time host override.
- **Check for Updates / Apply Update** updates an existing checkout through Git.
- **Desktop Updates** installs a signed update of the entire bundled app after
  you choose **Update and restart**.
- **Open Lumiverse Data Folder** opens the selected local server's storage.

Back up or export data before removing it. A checkout keeps its server data in
that folder or its configured `DATA_DIR`. The built-in server uses app-managed
storage unless you chose another location; use **Open Lumiverse Data Folder**
to find it. Uninstalling the app does not transfer or automatically erase this
data. Disable **Launch at Login**, quit, and remove the app using your platform's
normal uninstall process. Bun and Rust installed for checkout/source work are
shared tools and can be kept for other projects.

With remote access enabled, open `http://<this-computer-LAN-IP>:7860` from
another device on the same network, substituting your server's port. Allow
incoming connections through the host firewall if prompted. Detected LAN IPs
are already trusted; for a custom address, add its exact origin under
**Settings → Operator → Trusted Hostnames** and restart. The Operator panel's
**Remote Mode** changes origin restrictions and is separate from this listener
setting. HTTPS is required when connecting another Lumiverse Desktop client
and for installing a mobile PWA; see [Connect to a remote instance](#connect-to-a-remote-instance).
Turning this toggle off limits direct connections to this computer; a separately
configured reverse proxy or Tailscale Serve can still forward to its local port.

### Built-in server environment

Select **Open Lumiverse Data Folder** from the tray and open `server.env` in a
text editor. Desktop creates a commented template if the file is missing.
Save your changes, then use **Stop Server** and **Start Server** to apply them.

```dotenv
LUMIVERSE_SPINDLE_PREBUNDLE=true
BUN_OPTIONS=--smol
```

The first setting enables the experimental Spindle prebundle. The second adds
Bun's smaller heap mode to extension subprocesses. The main backend already
uses smol mode by default. To disable it, set `LUMIVERSE_SMOL=false` and remove
`--smol` from `BUN_OPTIONS`.

Variables already set when Desktop launches take precedence. Desktop's saved
data folder, port, and network access settings still control the launcher.

## Linux graphics and browser troubleshooting

Use **Browser → Linux Graphics & Diagnostics…** to choose a backend/rendering
mode, create opaque diagnostic windows or copy a redacted runtime report.
Changes take effect after quitting and reopening Desktop. Explicit launch
environment values take priority over saved choices.

The automatic policy starts natively when only Wayland is available. If the
desktop also provides XWayland, test **Native Wayland** explicitly. For NVIDIA,
test **disable explicit sync only** before the slower DMABUF/compositing
compatibility modes. These modes are recovery and diagnostic choices; a stable
software fallback does not establish restored graphics performance.

Equivalent engineering launch controls are:

```sh
LUMIVERSE_GDK_BACKEND=wayland __NV_DISABLE_EXPLICIT_SYNC=1 ./Lumiverse.AppImage
LUMIVERSE_GDK_BACKEND=x11 ./Lumiverse.AppImage
LUMIVERSE_LINUX_OPAQUE=1 ./Lumiverse.AppImage
```

If a system browser does not appear, check the desktop's HTTP/HTTPS default
handler. Desktop tries the OpenURI portal, then a host launcher when no portal
request was dispatched. A cancelled or ambiguous portal request does not
silently launch a second browser. Use the manual sign-in link or Retry.

<a id="audio-is-silent-on-linux"></a>Official AppImages include their GStreamer audio plugins. Installing host
plugins does not repair an older incomplete bundle; download a current build.
Distro-native packages and raw binaries need their own matching GTK/WebKitGTK
and GStreamer base/good runtime packages.

## Share screenshots and clips with extensions

On macOS and Windows, enable **Let Extensions Capture the Screen** in the root
tray menu beside system audio. You can also select **Set Up Screen Capture** in
an extension's permissions to enable the same toggle. Desktop asks you to
authorize the selected Lumiverse instance if needed. The toggle stays on across
restarts until you turn it off.
The extension also needs its screen capture or screen recording permission.

When the extension requests a screenshot or clip, choose a display or window in
native source selection. Selecting it starts capture immediately, with no Capture & Send
window or extra Send button. Desktop remembers that source for future requests from this
extension to the same destination until capture is turned off. Images and video have
separate approval. On macOS, remembering a source requires screen recording
permission; audio-only permission does not include your screen. macOS asks for
missing permission directly.

A remembered macOS display can restore after restarting Desktop. macOS window
choices and Windows capture items need a fresh choice after Desktop restarts;
closing the source can also require a fresh choice. Desktop never substitutes a
different source automatically.

Uncheck **Let Extensions Capture the Screen** to stop capture and forget saved
sources and approvals. Canceling a capture keeps the toggle and saved permissions
on. On macOS, use **Cancel This Capture** in the capture indicator to discard just
the current request. When you turn capture off, it stays off after restarting
Desktop. Enable it again when you want to share; the next request asks for a new source choice.

Screen capture on Linux is not available yet. Capture does not include system
audio or microphone audio, and no background recording buffer is maintained.
