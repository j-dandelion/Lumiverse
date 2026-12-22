---
title: Weaver settings
---

# Weaver settings

*New to Dream Weaver? Start with the guide: [Dream up a character](index.md).*

These settings change how much the Weaver does at once and how its model runs. Most people never need them.

Open the studio and click the sliders button next to **New** (**Weaver settings**). A blank field uses the default, which shows inside the box. Clear a field and click **Save** to go back to the default. The settings apply to every build.

---

## How Much the Studio Does in One Go

| Setting | What it controls |
|---------|------------------|
| **People per proposal** | How many people one **Propose people** pass suggests on a world's [People pane](people.md). |
| **Questions before a profile is suggested** | How many [weave](people.md#weave-a-named-npc) answers the pane considers "enough for a solid profile." You can always weave earlier or keep answering past it. |
| **Extra questions an interview may ask** | The cap on **deepening** questions after a build's essentials are covered. Raise it for builds where you want a thick [depth or lore book](studio-workflow.md#6-finalize) out of one session; post-finalize **Add lore** on a world is uncapped regardless. |
| **Most people picked up from one build** | The ceiling on how many people the world harvests into the roster from your own interview material at finalize. |

---

## How the Model Runs

Two temperatures, split by the kind of work. Higher is looser; lower is more deterministic.

| Setting | What it covers |
|---------|----------------|
| **Writing temperature** | Everything the model _composes_ for you — questions, directions, the Bible, rendered fields, lore entries, profiles. |
| **Judging temperature** | Everything the model _checks_ — the quality gates, the read-back, the import reading. |

The split exists because the two jobs want different things: writing benefits from room to move, judging benefits from consistency. If rendered fields feel samey, nudge the writing temperature up; if gate verdicts feel erratic between re-checks, bring the judging temperature down. Leaving both blank is fine.

---

## Reliability

| Setting | What it controls |
|---------|------------------|
| **Generation timeout (seconds)** | How long one step waits before it stops and shows an error. Raise it for slow models that keep timing out. Lower it to fail sooner when a connection is stuck. |
