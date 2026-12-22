---
status: guide
title: Make your first picture
---

# Make your first picture

Lumiverse can make pictures for your chats: a background that changes with the scene, an image in the chat, or a picture you describe yourself. It uses a separate **image generation connection**, like ComfyUI on your own computer or an online service like NovelAI or OpenAI. In this guide you'll add one and make a picture of the current scene.

!!! tip "You don't need it to chat"
    Image generation is optional and off until you turn it on. Online image services usually cost money per picture.

---

## <span class="lv-num">1</span> Add an image connection

1. Open the **Connect** tab and scroll down to **Image Generation**.
2. Click **New Image Gen Connection**.
3. Give it a **Name** and pick the **Provider**.
4. Fill in what that provider needs: usually an **API Key** for an online service, or an **API URL** for one on your own computer. Leave **API URL** empty to use the provider's usual address.
5. Pick a **Model**. The refresh button next to it loads the list from the provider where it can.
6. Click **Create**.

![The new image generation connection form with Name, Provider OpenAI, API Key, API URL and Model filled in, and the Create button circled](../assets/guides/image-generation/new-image-connection.webp)

## <span class="lv-num">2</span> Turn it on

Open a chat, then open the **ImgGen** tab. Tick **Enable Image Generation**.

![The Image Gen tab with the Enable Image Generation switch circled](../assets/guides/image-generation/enable-image-generation.webp)

!!! note "It generates after every reply"
    Once it's on, **Auto-Generate On Reply** is ticked by default, so a picture is made after each reply. Untick it if you'd rather make pictures only when you ask.

## <span class="lv-num">3</span> Pick how the prompt is made

In the same tab:

- **Connection**: your image connection.
- **Mode**: how the picture is described. **Scene tool** (the default) has an AI read the chat and describe the scene. **Custom prompt** sends your own description.
- **Output**: where the picture goes. **Set as background** is the default.

**Scene tool** needs a second AI to read the chat: the Council's sidecar connection unless you pick another. If you haven't set one up, use **Custom prompt**.

To write your own description, set **Mode** to **Custom prompt** and click **Edit** next to **Active Main Preset**. In **Prompt Studio**, write the **Prompt**, give it a **Preset name**, click **Save as New**, then **Done**.

![Prompt Studio with a prompt about a harbor at night, the preset name Harbor night, and the Save as New button circled](../assets/guides/image-generation/prompt-studio.webp)

## <span class="lv-num">4</span> Make a picture

Click **Generate Now** at the bottom of the tab.

![The bottom of the Image Gen tab, with the Harbor night preset active and the Generate Now button circled](../assets/guides/image-generation/generate-now.webp)

!!! success "You're done when"
    The new picture shows at the bottom of the **ImgGen** tab, and in the chat where your **Output** sends it.

    Nothing happens or you see an error? Test the image connection in the **Connect** tab (**⋮** → **Test connection**), and check that it's the **Connection** picked in the **ImgGen** tab.

![A generated night harbor picture at the bottom of the Image Gen tab, with Clear, Generate Now and Force Generate below it](../assets/guides/image-generation/generated-preview.webp)

**Clear** removes the current picture. **Force Generate** makes a new one even if the scene hasn't changed.

---

## Next guide

[Let the AI search the web](../settings/search-the-web.md)  
Let the AI look things up while it writes.

!!! docs "Want the details?"
    - [Setup & Providers](setup.md): every image provider, how to set each one up, and ComfyUI workflows.
    - [Prompts & Presets](prompts-and-presets.md): the prompt modes, saved prompts, and tying a preset to a character.
    - [Scene, Output & Timeouts](scene-and-output.md): when a new picture is made, where it goes, and time limits.
