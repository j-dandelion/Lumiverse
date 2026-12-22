---
status: guide
title: Council
---

# Council

The **Council** is a small team of AI advisors that read the chat before each reply. Each advisor runs a few quick checks, called **tools**, like "suggest where the story goes next" or "point out slow pacing". Their notes go to the AI that writes the reply, so the reply can use them. Your character still gives the only reply you see.

Each advisor is a **Lumia**: a short character with a look, a personality and a way of giving advice. Lumias come in **packs**, which you get from the [Pack Browser](../packs/index.md) or make yourself.

!!! tip "You don't need it to start"
    Council is optional. Try it when you want more planning in the story, or a second opinion on pacing and style. It sends extra requests, so it costs more.

---

## <span class="lv-num">1</span> Get a Lumia

You need at least one Lumia in a pack. If the [Pack Browser](../packs/index.md) is empty, import a pack there, or make a Lumia in the **Create** tab (see [Managing packs](../packs/managing-packs.md)).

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

![The Feedback view showing two results from the member Wren, with Suggest Direction opened](../assets/guides/council/council-feedback.webp)

---

## The three views

The **Council** tab has three views at the top:

| View | What it's for |
|---|---|
| **Setup** | Turn Council on, pick the sidecar, add members and give them tools. |
| **Feedback** | Read what each tool said for the last reply. A green dot means Council is on, and a number shows how many results there are. |
| **OOC** | Short out-of-character comments next to the story. See [OOC](../chatting/ooc.md). |

## Council or group chat?

| | Council | [Group chat](../chatting/group-chats.md) |
|---|---|---|
| **Who replies** | Only your character | Several characters take turns |
| **Advisors** | Give notes behind the scenes | Talk in the chat |
| **Tools** | Yes | No |

<details markdown>
<summary>How the advice reaches the AI</summary>

After you send a message, each member runs its tools on the sidecar. Lumiverse puts the results together into a **deliberation** and adds it to what the main AI reads.

The default preset already has a **Council** block that adds the deliberation when Council is on. If you use another preset, add it yourself: in the **Preset** tab, click **Add Prompt**, then pick **Council Deliberation** under **Lumiverse Council**. Without it, the main AI never sees the advice.

</details>

<details markdown>
<summary>Chimera Mode</summary>

**Chimera Mode** (under **Lumia Modes** in **Setup**) is a different idea: it merges several Lumia looks into one blended character, picked under **Lumia Selection**. It's for character setups, not for advisors. While Council is on, the **Lumia Selection** pickers are turned off.

</details>

## Learn more

- [Setting up Council](setting-up-council.md): every setting in **Setup**, profiles and memory between turns.
- [Council tools](council-tools.md): what each tool does, and how to make your own.

## Next

- [Pack Browser](../packs/index.md): find and manage the packs your Lumias come from.
