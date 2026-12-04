# 🎃 HauntPost — Halloween Costume Poster Maker

Turn any photo into a polished Halloween costume poster in about a minute —
no account, no server, everything happens locally in your browser.

**Kiroween 2026 · Costume Contest category**

## What it does

- 📸 **Upload a photo** (or play with the built-in haunted sample scene)
- 🎨 **Five hauntings, one click each** — Pumpkin Patch, Ghostly Manor,
  Vampire Night, Witch's Brew, Skeleton Party. Each theme is a full visual
  treatment: color grade, tint, vignette, patterned frame, and typography.
- ✍️ **Your words** — live title & subtitle with a glowing display font
- 👻 **Sticker stamps** — pumpkins, ghosts, bats, webs, moons… plus a
  "Surprise me" random combo button
- ⬇ **Export** a full-resolution 900×1200 PNG, ready to share

The app itself is dressed for the contest: animated fog, drifting bats, a
flickering neon title, and a moonlit purple night palette — the haunting UI
is not decoration on top of the function, it *is* the experience of making
the poster. It also respects `prefers-reduced-motion` and stacks cleanly
on phone screens.

## Run it

No build step, no dependencies:

```bash
# any static server, e.g.
python3 -m http.server 8080
# then open http://localhost:8080
```

Or just open `index.html` in a browser.

## How it was built (with Kiro)

This project was developed spec-first with **Kiro**:

- `.kiro/specs/haunted-poster-maker/` — requirements (EARS-style acceptance
  criteria), design, and task list that drove the implementation
- `.kiro/steering/` — product and tech steering rules (vanilla stack,
  themes-as-data, client-side-only privacy)

Architecture: a single 900×1200 canvas with one `render()` pipeline —
photo → color grade → tint/vignette → frame → stickers → text — driven by
a plain state object. Themes are declarative config objects, so adding a
sixth haunting is data entry, not new code.

## Privacy

Photos never leave the device. There is no backend and no analytics.

## License

MIT
