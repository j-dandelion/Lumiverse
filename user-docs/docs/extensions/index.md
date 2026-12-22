---
status: guide
title: Install an extension
---

# Install an extension

**Extensions** add features to Lumiverse that other people have built: new tabs, buttons, macros, voices, tools and more. They're managed in the **Extend** tab of the drawer. (Lumiverse's extension system is called **Spindle**.)

Each extension runs in its own sandbox, and can only touch your data if you give it permission. In this guide you'll install one from GitHub and switch it on.

!!! tip "You don't need any to start"
    Lumiverse works fine without extensions. Install one when it does something you want.

!!! warning "Only install extensions you trust"
    Extensions run real code on your server. Installing one is like running a program someone sent you. Some permissions also need an owner or admin to approve them.

---

## <span class="lv-num">1</span> Copy the extension's address

Find the extension's GitHub page and copy its address, like `https://github.com/someone/some-extension`.

## <span class="lv-num">2</span> Install it

1. Open the **Extend** tab in the drawer.
2. Click **Add Extension** at the top.
3. Paste the address into **GitHub repo URL...** under **Install from Source**. If a **Branch** menu appears, leave it on **Default** unless you were told otherwise.
4. Click **Install from Source**.

![The Add Extension menu open in the Extend tab, with a GitHub address pasted and Install from Source circled](../assets/guides/extensions/install-from-source.webp)

## <span class="lv-num">3</span> Switch it on

A new extension starts switched off. Click **Enable** on its card, and turn on any permissions it needs under **Permissions**.

!!! success "You're done when"
    The extension's card says **Enabled**, and its feature shows up (for example, a new tab in the drawer).

    Install failed? Check the address opens the extension's GitHub page in your browser, and that your Lumiverse can reach GitHub.

---

## Next guide

[Make your own pack](../packs/make-a-pack.md)  
Write your own writing style and share it as a pack.

!!! docs "Want the details?"
    - [Managing extensions](managing.md): updating, install scope, permissions, extension-provided AI providers, and notes for developers.
