# TimeScrub

A tiny illustrated neighborhood that changes from first light to late night as you move through a day.

## Setup

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build`.

## How it works

The fixed scene sits above a 600vh scroll spacer. Scroll position is mapped to a single `--time` value from 0 to 24 hours; the page opens at 05:00. `requestAnimationFrame` eases the current time toward the scroll target, and writes time-derived CSS custom properties to `:root`. The sky, sun and moon, shadows, windows, lamps, characters and clock all follow those shared values. Scene shapes are generated with inline SVG—no image assets or UI framework.

Use the scrubber to jump or drag to a time, or use the arrow keys to advance in 15-minute steps. The scene scales with its SVG viewBox, supports touch scrolling, and honors reduced-motion preferences.

## Project docs

- [System architecture](docs/system-architecture.md) — runtime components, module boundaries, and time-state flow.
- [Workflow](docs/workflow.md) — how user input updates the scene and how to develop and verify changes.

## Project structure

```text
index.html
style.css
src/
  main.js        # App bootstrap and animation frame loop
  time.js        # Scroll/time conversion and smoothing helpers
  sky.js         # Sky keyframes, celestial paths, and phase names
  scene.js       # Procedural SVG neighborhood
  characters.js  # SVG people, cat, and car
  ui.js          # Clock, scrubber, and keyboard controls
docs/
  system-architecture.md
  workflow.md
```

## Demo GIF

To capture a short demo, run `npm run dev`, open the page in a browser, and record a screen capture while scrolling from dawn through night. Save the resulting GIF as `demo.gif` in this folder if you want to add it to the README.
