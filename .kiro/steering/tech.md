# Tech steering

- Vanilla HTML/CSS/JS only. No frameworks, no bundler, no npm dependencies.
- Single canvas (900×1200) with one `render()` path driven by a plain
  state object; every control mutates state then calls `render()`.
- All processing client-side; user photos never leave the device.
- Fonts: Google Fonts display font with system fallbacks; the app must
  still work fully offline after first load except the font.
- Respect `prefers-reduced-motion` for all decorative animation.
