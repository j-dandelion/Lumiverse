# Lumiverse user guides

The source for the user guides site. Build it from the repository root with:

```sh
uvx zensical build --clean --config-file user-docs/zensical.toml
```

The menu lives in the `nav` section of `zensical.toml`. Each top tab lists its guides first, then its feature docs.

The beginner track is the `beginner_track` list in `zensical.toml`. On those pages, the Previous and Next buttons at the bottom follow the track (`overrides/partials/footer.html`); other pages follow menu order. Track guides also get a progress bar under their title (`overrides/partials/content.html`), shown only once the reader has opened the first track guide in that browser (one `localStorage` flag, set by `overrides/main.html` and `docs/javascripts/beginner-track.js`). When you add, remove or move a track guide, change that list and the guides' `Next guide` cards together.

The app's help buttons (the **?** in each drawer tab and the book button in Settings) open pages by path: see `frontend/src/lib/drawer-tab-registry.tsx` and `frontend/src/lib/guides/settings-guides.ts`. Some open a row of `getting-started/tabs-and-settings.md` through an empty `<span id="...">` at the start of that row. Keep those ids when you edit the tables; `settings-guides.test.ts` checks that every path and id still exists.

## Guides and docs

Every page is one of two kinds. Keep each to its own job, so the same steps aren't written twice.

### Guides: walk one task

A guide takes a newcomer through one task from start to finish, like "Make your first lorebook".

- Mark it with `status: guide` in the front matter. The menu then shows it in teal with a map icon.
- Open with what the task gets you, and a **Before you start** line if it needs something done first.
- Use numbered steps: `## <span class="lv-num">1</span> Step name`.
- Cover only the choices a newcomer needs. Leave every other option to the doc.
- Don't link out in the middle of a step.
- End with a `!!! success "You're done when"` box (and what to check if it didn't work), then `## Next guide` with the next guide's link on one line and a one-sentence description on the next (end the link line with two spaces; the site shows both as one card), then a `!!! docs "Want the details?"` box that links the matching docs.

### Docs: explain one feature

A doc is the reference for one feature, like "Entries" or "Regex Scripts".

- Open with a line that points to the matching guide, like `*New to lorebooks? Start with the guide: [Make your first lorebook](index.md).*`, when one exists.
- Say what the feature is, then where it lives with a `**Where:**` line.
- Cover every option, setting and mode, usually in tables, plus limits, edge cases and fixes for common problems.
- Don't repeat a guide's walk-through. Link to the guide instead.
- No `You're done when` boxes and no `Next guide`.
- A short numbered list is fine for a setup that no guide covers, like adding an SSO provider, or for an order that matters, like how entries are picked.
- End with `## Related`.

If you find the same steps in a guide and a doc, keep them in the guide and turn the doc's copy into reference.
