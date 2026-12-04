# Requirements Document

## Introduction

HauntPost is a browser-based Halloween costume poster maker built for the
Kiroween 2026 hackathon (Costume Contest category). A user uploads a photo,
picks a spooky theme, and gets a polished, shareable Halloween poster in
under a minute — no account, no server, everything runs locally in the
browser. The product bets on one thing: a haunting, polished user interface
whose atmosphere directly serves the function (turning an ordinary photo
into a Halloween costume poster).

## Glossary

- **Poster**: the 900×1200 (3:4) canvas composition the user exports as PNG.
- **Theme**: a named visual treatment (frame, color grade, decorations,
  default title) applied to the photo.
- **Sticker**: a decorative emoji glyph the user can stamp onto the poster.
- **Color grade**: the canvas filter chain (brightness/contrast/saturate/
  hue/sepia) plus tint and vignette that give a theme its mood.

## Requirements

### Requirement 1: Photo intake

**User story:** As a visitor, I want to use my own photo (or a built-in
sample scene), so that I can start making a poster immediately.

#### Acceptance Criteria

1. WHEN the user selects an image file, THE SYSTEM SHALL draw it onto the
   poster canvas using cover-fit (fill the frame, crop overflow, keep
   aspect ratio).
2. WHEN no photo has been uploaded, THE SYSTEM SHALL render a built-in
   sample night scene so the poster is never blank.
3. THE SYSTEM SHALL process the photo entirely on the client; no image
   data leaves the device.

### Requirement 2: Themes

**User story:** As a visitor, I want to switch between Halloween themes,
so that my poster can feel pumpkin-cozy, ghostly, vampiric, witchy, or
skeletal with one click.

#### Acceptance Criteria

1. THE SYSTEM SHALL offer at least five themes: Pumpkin Patch, Ghostly
   Manor, Vampire Night, Witch's Brew, Skeleton Party.
2. WHEN the user selects a theme, THE SYSTEM SHALL re-render the poster
   with that theme's frame, color grade, tint, vignette, corner
   decorations, and default title within one frame.
3. EACH theme SHALL define its full treatment in a single declarative
   configuration object (name, colors, filter, frame style, decorations,
   default texts) so new themes are data, not code.

### Requirement 3: Text customization

**User story:** As a visitor, I want to edit the poster title and subtitle,
so that the poster says what I want it to say.

#### Acceptance Criteria

1. WHEN the user edits the title or subtitle input, THE SYSTEM SHALL
   re-render the poster text live.
2. THE SYSTEM SHALL draw the title with a display font, letter glow, and
   theme accent color, and SHALL wrap or shrink text that exceeds the
   poster width.

### Requirement 4: Stickers

**User story:** As a visitor, I want to stamp Halloween stickers onto the
poster, so that I can decorate it playfully.

#### Acceptance Criteria

1. WHEN the user clicks a sticker button, THE SYSTEM SHALL add that glyph
   at a randomized position, size, and slight rotation.
2. THE SYSTEM SHALL provide a clear-all action that removes every sticker.
3. Stickers SHALL render above the photo and frame but below the title
   text block's background band, keeping text readable.

### Requirement 4a: Sticker palette composition

**User story:** As a visitor, I want the sticker palette to include a
representative set of Halloween icons, so that I have enough variety to
decorate any theme without redundancy.

#### Acceptance Criteria

1. THE SYSTEM SHALL provide at least thirteen distinct Halloween-themed
   sticker glyphs, covering the categories of jack-o'-lanterns, spirits,
   creatures, celestial bodies, sweets, occult objects, and candle/fire
   imagery (e.g. 🎃 👻 🦇 🕸️ 🕷️ 💀 🌕 🍬 🧙 ⚰️ 🔮 🦉 🕯️).
2. WHEN new glyphs are added to the palette, THE SYSTEM SHALL require no
   code changes outside the STICKERS constant.

> **Status:** Draft — added to cover the 🕯️ candle glyph introduced on
> 2026-xx-xx. Awaiting review.

### Requirement 5: Export

**User story:** As a visitor, I want to download my poster as a PNG, so
that I can share it anywhere.

#### Acceptance Criteria

1. WHEN the user clicks Export, THE SYSTEM SHALL download the current
   canvas as a PNG file named `hauntpost-<theme>.png` at full 900×1200
   resolution.
2. The exported image SHALL match the on-screen preview pixel-for-pixel.

### Requirement 6: Atmosphere (Costume Contest core)

**User story:** As a visitor, I want the app itself to feel like a haunted
house party, so that making the poster is part of the Halloween fun.

#### Acceptance Criteria

1. THE SYSTEM SHALL present a dark, polished UI with animated fog,
   drifting bats, a moonlit gradient, and flickering accent lighting.
2. THE SYSTEM SHALL remain fully usable on a phone-width viewport
   (controls stack below the preview).
3. Decorative animation SHALL respect `prefers-reduced-motion`.

### Requirement 7: Sticker editing

**User story:** As a poster maker, I want to adjust each sticker after
stamping it, so the layout looks deliberate instead of random.

#### Acceptance Criteria

1. WHEN the user clicks a sticker on the canvas, THE SYSTEM SHALL select
   it and show a dashed selection ring with a resize handle.
2. WHEN the user drags a selected sticker, THE SYSTEM SHALL move it,
   clamped inside the canvas.
3. WHEN the user drags the handle, scrolls the mouse wheel over the
   canvas, or moves the size slider, THE SYSTEM SHALL resize the selected
   sticker between 24px and 260px.
4. WHEN the user clicks Delete selected, THE SYSTEM SHALL remove only
   the selected sticker; Clear stickers SHALL remove all of them.
5. The selection ring SHALL NOT appear in the exported PNG.
