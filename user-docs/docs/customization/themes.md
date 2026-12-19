---
title: Theme
---

# Theme

The **Theme** tab changes how Lumiverse looks: its colors, light or dark mode, text size and corner shape. Changes show up right away, and **Reset to Default** always brings back the original look.

Lumiverse starts with the **Lumiverse Purple** theme in **Dark** mode.

---

## <span class="lv-num">1</span> Pick a preset

1. Open the drawer and click the **Theme** tab.
2. Under **Presets**, click a preset to try it.

![The Theme tab with Mode set to Dark and the Lumiverse Purple preset circled](../assets/guides/customization/theme-presets.webp)

!!! success "You're done when"
    The preset you clicked has a check mark and the app's colors have changed.

A preset changes the colors only. It keeps your mode, so to get a light theme, pick **Light** under **Mode** (see step 3).

**Character Aware** is a special preset. It takes its colors from the current character's picture, so each character gets their own look.

## <span class="lv-num">2</span> Change the accent color

The accent color is used for buttons, links and highlights.

- Under **Accent Color**, click one of the color dots.
- Or click **Custom** and move the **Hue**, **Saturation** and **Luminance** sliders.

## <span class="lv-num">3</span> Choose light or dark

Under **Mode**, pick **Dark**, **Light** or **System**. **System** follows your computer or phone's setting.

## <span class="lv-num">4</span> Adjust size and shape

Under **Controls**:

| Setting | What it does |
|---|---|
| **Corner Radius** | How round the corners of buttons and panels are |
| **Font Scale** | The size of text only |
| **UI Scale** | The size of everything: text, buttons and panels |
| **Glass effects** | The see-through, blurred look of panels. Turn it off if the app feels slow on an older device. |

!!! tip "Sliders moving by accident?"
    Click **Lock controls** to stop the sliders changing while you scroll. On phones and tablets they start locked; click **Unlock controls** to change them.

## <span class="lv-num">5</span> Keep the look you made

Click **Save to My Themes**. Your theme then appears under **My Themes**, so you can switch back to it with one click.

To start over, click **Reset to Default**.

### Liquid Glass

Enable **Liquid glass** in the Controls section to add refraction and highlights to glass surfaces and slider thumbs. It is off by default and requires **Glass effects**. Efficiency rendering and the system's reduced-motion preference disable the effect. Browsers without SVG backdrop refraction retain the frosted appearance.

Liquid glass belongs to the saved theme. Turning off **Glass effects** with device-specific controls enabled pauses the effect on that device without changing the saved theme or other devices.

---

## More options

<details markdown>
<summary>Base colors</summary>

Under **Base Colors**, click a color (**Primary**, **Secondary**, **Background**, **Text**, **Danger**, **Success**, **Warning**, **Speech** or **Thoughts**) to edit it. Pick a new color, or type a **Hex** or **R G B** value. **Reset** puts that color back.

Dark and light mode each keep their own base colors.

</details>

<details markdown>
<summary>Sharing themes</summary>

- **Export Theme** saves the current theme as a `.lumitheme` file. It includes your colors and settings, plus any custom CSS, component overrides and theme assets.
- **Import Theme** loads a `.lumitheme` file. Older `.lumiverse-theme` and JSON files also work.

</details>

<details markdown>
<summary>Extension themes</summary>

Some extensions change the app's colors on top of your theme. When one does, an **Extension Themes** section appears in the Theme tab and shows which extension it is. Picking a preset clears these changes. Turning the extension off removes them too.

</details>

<details markdown>
<summary>Desktop app only: rendering and see-through background</summary>

In the Lumiverse desktop app, **Controls** also has **Rendering** (**Efficiency**, **Balanced** or **Quality**) and **Use translucent desktop background**, with **Tint**, **Opacity** and **Blur background** settings.

</details>

---

## For theme makers

These sections are for people who write their own CSS. You don't need them to change colors.

<details markdown>
<summary>Custom CSS and component overrides</summary>

In the **Theme** tab, under **Advanced**, click **Custom CSS Editor**. This opens the **Theme Editor**. It supports:

- **Custom CSS** — raw CSS that's injected after the built-in stylesheet, so you can override any variable or selector
- **Component Overrides** — safe TSX decorators for built-in components (advanced; imported overrides are quarantined until you explicitly approve them, for safety)

With the CSS or TSX editor focused, press **Ctrl+F** (**Cmd+F** on macOS) to open its find and replace panel. Selected text becomes the initial search query. Use **Enter** / **Shift+Enter** to move between matches and **Escape** to close search and return to editing. Search stays within the current code document in both the modal and docked editor.

Component starter templates render `<Original />`, a trusted slot containing the
complete built-in component. Keep that slot in the template and add markup around
it so native behavior—actions, swipes, editing, greetings, accessibility, and new
features added in later releases—continues to work. Removing `<Original />` opts
into a full replacement, which means the replacement must recreate every feature
it needs.

```jsx
export default function BubbleMessage(props) {
  return (
    <>
      <Original />
      <div className="message-decoration">✦</div>
    </>
  )
}
```

Use per-component CSS when the change is purely visual; it layers onto the native
component without changing its React structure.

</details>

<details markdown>
<summary>Choosing which avatar image a message uses</summary>

The example below intentionally replaces the built-in message markup because it
changes the avatar source, not just its presentation. A full replacement must
also render any actions or controls it wants to retain. For sizing, cropping,
borders, and other visual avatar changes, keep `<Original />` and use CSS instead.

`BubbleMessage` and `MinimalMessage` component overrides receive the same avatar sources. Use `message.avatar` when the theme needs a specific shape or resolution:

```jsx
export default function BubbleMessage({ message, styles }) {
  const avatarSrc = message.avatar.cropped.lg || message.avatar.cropped.sm || message.avatarUrl

  return (
    <div className={styles.card || ''}>
      <img src={avatarSrc || ''} alt={message.displayName} />
      <Content />
    </div>
  )
}
```

The available sources are:

- `message.avatar.cropped.sm`, `.lg`, and `.full` — the square crop at about 300 px, about 700 px, or original resolution
- `message.avatar.original.sm`, `.lg`, and `.full` — the uploaded aspect ratio at those same tiers
- `message.avatarUrl` — the source selected by the current message style; it also follows that style's **Use full-size avatars** preference
- `message.fullAvatarUrl` — the original aspect ratio at full resolution

Use the same expressions in a `MinimalMessage` override; only the exported function/component being overridden changes. Changing an image's `src` requires a component override—Custom CSS can resize or crop the rendered image, but cannot select another source URL.

</details>

<details markdown>
<summary>Theme assets</summary>

When your custom CSS needs pictures, icons or fonts, upload them as **theme assets** instead of linking to another website:

1. In the **Theme Editor**, click **Assets** to open **Theme Assets**.
2. Click **Upload** and pick an image, SVG or font file.
3. Use it in your CSS with a relative path, like `url("./assets/bg.png")`. For fonts, use the same kind of path inside `@font-face`.

Lumiverse turns these paths into working links when the theme loads, so they keep working when you share the theme. Each asset also has a **WebP** button that makes a large PNG or JPG smaller.

</details>

<details markdown>
<summary>Theme packs</summary>

A **Theme Pack** bundles everything together — theme variables, custom CSS, component overrides, and uploaded assets — into a single shareable `.lumitheme` file. In the **Theme Editor** you can:

- **Export .lumitheme** — Package the current theme + CSS + assets into a file you can hand to someone else (the Theme tab's **Export Theme** does the same)
- **Import Theme** — Load a pack into Lumiverse. Imported component overrides arrive disabled by default and must be explicitly enabled, which prevents an untrusted pack from running arbitrary code on import.

Theme Packs travel with their assets, so a recipient sees exactly what you see without needing to re-upload images.

</details>

<details markdown>
<summary>Recovering from a broken theme</summary>

If custom CSS or a component override makes the interface inaccessible, open Lumiverse with `?safe-theme=1` appended to its URL, for example `https://lumiverse.example.com/?safe-theme=1`. This suppresses custom CSS and component CSS/TSX overrides for that browser session without deleting them. Remove the query parameter and reload when the theme has been repaired.

In the iOS app, hold two fingers still on the screen for just over half a second to open the native app controls, then choose **Disable custom theme**. VoiceOver and Switch Control users can use the **App controls** button. This reloads the current page in safe theme mode so you can repair or disable the saved overrides, even when the themed interface is inaccessible. Choose **Restore custom theme** to remove the recovery query and reload; any server-wide safe theme setting still applies. Recovery lasts for the loaded frontend session, so repair the saved overrides before reconnecting or loading a page without the query.

Server operators and theme developers can also start Lumiverse with safe theme mode enabled:

```bash
./start.sh --safe-theme
# Windows PowerShell: .\start.ps1 -SafeTheme
# Direct/server/container launches can set LUMIVERSE_SAFE_THEME=true instead.
```

The startup flag applies to every browser using that server. Unset it and restart Lumiverse to restore saved styling. The existing `Ctrl+Shift+U` shortcut remains available when the app has mounted; unlike safe theme mode, the shortcut persists the disabled state of the current CSS and component overrides.

</details>

<details markdown>
<summary>How themes work under the hood</summary>

Every color, size and effect is a CSS variable. That's why theme changes apply right away with no reload, and why an extension can change one color without breaking the others.

</details>

## Next

- [Wallpaper](wallpapers.md): put a picture or video behind your chats.
- [Display modes](display-modes.md): change how messages look.
