---
status: guide
title: Set up Council
---

# Set up Council

The **Council** is a small team of AI advisors that read the chat before each reply. Each advisor runs a few quick checks, called **tools**, like "suggest where the story goes next" or "point out slow pacing". Their notes go to the AI that writes the reply, so the reply can use them. Your character still gives the only reply you see.

Each advisor is a **Lumia**: a short character with a look, a personality and a way of giving advice. Lumias come in **packs**. In this guide you'll turn Council on with one advisor and read its first notes.

**Before you start:** get a pack with at least one Lumia. [Get a pack](../packs/index.md) shows how.

!!! tip "You don't need it to start"
    Council is optional. Try it when you want more planning in the story, or a second opinion on pacing and style. It sends extra requests, so it costs more.

---

## <span class="lv-num">1</span> Get a Lumia

You need at least one Lumia in a pack. Open the **Browser** tab and check that a pack with Lumias is there. If it's empty, import a pack first, or make a Lumia in the **Create** tab.

## <span class="lv-num">2</span> Turn Council on

Open the drawer, click the **Council** tab and stay on **Setup**. Click **Council Disabled** at the top so it says **Council Enabled**.

## <span class="lv-num">3</span> Pick the advisors' AI

Advisors run their tools on a separate AI connection, the **sidecar**. Under **Sidecar LLM**, open **Connection Profile** and pick a connection. Then pick or type a **Model**. A small, fast, cheap model is enough.

![The Sidecar LLM section of the Council tab, with the Connection Profile menu circled](../assets/guides/council/council-sidecar.webp)

## <span class="lv-num">4</span> Add a member

Scroll down to **Council Members** and click **Add Member**. Click a Lumia in the list to add it.

![The Council Members list open, with the Lumia Wren circled](../assets/guides/council/council-add-member.webp)

**Quick Add Pack** adds every Lumia from one pack at once.

## <span class="lv-num">5</span> Give it tools

A member with no tools gives no advice. Click the member to open it, click **Assign Tools**, and tick a few tools. **Suggest Direction** and **Voice Concern** are good first picks. Click **Done**.

![A council member opened, with Suggest Direction and Voice Concern ticked and the Done button circled](../assets/guides/council/council-assign-tools.webp)

!!! success "You're done when"
    You send a message, and the **Feedback** view in the **Council** tab shows each tool's result after the reply. Click a result to read it.

    No results? Check that the member has tools ticked, and that the **Sidecar LLM** connection works (test it in the **Connect** tab).

![The Feedback view showing two results from the member Wren, with Suggest Direction opened](../assets/guides/council/council-feedback.webp)

---

## Next guide

[Make your first picture](../image-generation/index.md)  
Have Lumiverse draw a scene from your chat.

!!! docs "Want the details?"
    - [Council settings](setting-up-council.md): the three views, every setting in **Setup**, Council versus group chats, and how the advice reaches the AI.
    - [Council tools](council-tools.md): what each tool does, and how to make your own.
