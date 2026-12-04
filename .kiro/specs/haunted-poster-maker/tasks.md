# Implementation Plan

- [x] 1. Project skeleton: index.html layout (header, stage, controls),
      styles.css haunted theme with fog/bat animation and responsive
      stacking, app.js state + single render() entry.
- [x] 2. Photo intake: file input, cover-fit draw, procedural sample night
      scene (moon, hills, haunted house, bats) when no photo is loaded.
- [x] 3. Theme engine: THEMES config objects for Pumpkin Patch, Ghostly
      Manor, Vampire Night, Witch's Brew, Skeleton Party; color grade via
      ctx.filter + tint + vignette; frame motifs per theme.
- [x] 4. Text: title/subtitle inputs wired to live render; display font,
      glow, auto-shrink for long titles; bottom gradient band + credit line.
- [x] 5. Stickers: palette of Halloween glyphs, randomized placement,
      clear-all.
- [x] 6. Export: PNG download at 900×1200 named hauntpost-<theme>.png.
- [x] 7. Polish pass: prefers-reduced-motion support, phone layout check,
      README with run/submission notes.
- [x] 8. Sticker editing: click to select (dashed ring + handle), drag to
      move, handle / wheel / slider resize (24-260px), delete-selected;
      selection cleared before export so the ring never reaches the PNG.

## Manual test checklist

- [ ] Each of the 5 themes renders a visibly distinct poster
- [ ] Upload portrait + landscape photos → cover-fit has no distortion
- [ ] Long title shrinks instead of overflowing
- [ ] Add 10 stickers → all visible; clear-all removes them
- [ ] Exported PNG matches preview
- [ ] At 390px width the controls stack and stay tappable
