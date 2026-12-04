# Design Document

## Overview

HauntPost is a zero-dependency static web app: `index.html`, `styles.css`,
`app.js`. No build step, no backend, no external assets besides an optional
Google Font (with system fallbacks). All image processing happens on a
single HTML canvas via the 2D context.

## Architecture

```
index.html   layout: header / preview stage / control panel
styles.css   haunted UI theme, fog & bat animations, responsive layout
app.js       state, theme configs, render pipeline, UI wiring
```

### State

```js
state = {
  photo: HTMLImageElement | null,   // null → sample scene
  theme: 'pumpkin',                 // key into THEMES
  title: string, subtitle: string,
  stickers: [{ glyph, x, y, size, rot }],
}
```

Every control mutates state and calls `render()` — one render path, no
partial updates.

### Render pipeline (canvas 900×1200)

1. **Photo layer** — cover-fit draw of the photo (or the procedural sample
   scene: moon, hills, haunted house silhouette, bats).
2. **Color grade** — `ctx.filter` chain from the theme, applied while
   drawing the photo; then a translucent theme tint overlay and a radial
   vignette.
3. **Frame** — theme frame style drawn as border bands + repeating motif
   (pumpkins, webs, bats, bones, moons) along the edges.
4. **Stickers** — each sticker glyph drawn with rotation.
5. **Text block** — bottom gradient band, title in display font with glow
   shadow, subtitle beneath, small "HAUNTPOST · KIROWEEN 2026" credit line.

### Themes as data

```js
THEMES = {
  pumpkin: { label, accent, deep, filter, tint, frameMotif, deco: [glyphs],
             defaultTitle, defaultSub },
  ghost:   { ... }, vampire: { ... }, witch: { ... }, skeleton: { ... },
}
```

Adding a theme = adding one object; the pipeline is theme-agnostic.

## Error handling

- Non-image file selected → ignored, sample scene stays.
- Very large photos → drawn via cover-fit math only (no intermediate
  copies), so memory stays bounded by the canvas size.
- Export uses `canvas.toBlob`; if blocked, falls back to `toDataURL`.

## Testing

- Manual checklist in `tasks.md` (render per theme, sticker add/clear,
  text overflow, export matches preview, mobile layout, reduced motion).
