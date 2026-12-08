# Workflow

This document describes both the page's runtime interaction flow and the project development loop.

## Runtime interaction

1. The page opens at `05:00`; the tall scroll spacer maps its scroll range to `0–24` hours.
2. Scrolling updates the target time. Dragging or clicking the scrubber, or pressing an arrow key, sets a target time through the same scroll mapping.
3. `requestAnimationFrame` eases the displayed time toward the target.
4. The current time drives sky keyframes and phase, celestial positions, shadows, window and lamp lighting, character visibility, and vehicle position.
5. `main.js` publishes those results as CSS custom properties. The SVG scene and CSS render them, while the UI updates the clock, phase label, and slider value.

The left/right and up/down arrow keys each step by 15 minutes. The scrubber is also a keyboard-accessible slider. On reduced-motion devices, scrolling and scrubbing continue to work, but decorative drift and twinkle are suppressed.

## Development

### Start locally

```sh
npm install
npm run dev
```

Vite prints the local development URL. The `dev` script runs the Vite server; `build` creates the production bundle in `dist/`; `preview` serves that bundle locally.

### Where to make changes

- Time mapping or initial scroll position: `src/time.js`.
- Sky colors, celestial movement, or phase boundaries: `src/sky.js`.
- SVG buildings and scene composition: `src/scene.js`.
- Character or vehicle shapes: `src/characters.js`.
- Clock, scrubber, or keyboard behavior: `src/ui.js`.
- Shared time scheduling and root CSS variables: `src/main.js`.
- Layout, animation presentation, responsive rules, or reduced motion: `style.css`.

Keep the current-time value as the source for time-dependent behavior. Put new presentation values on `:root` as CSS custom properties when SVG or CSS needs to consume them.

### Verify changes

```sh
npm run build
npm run preview
```

During development, manually check representative points across the day: early light, noon, dusk, and night. Also check scrubber dragging, 15-minute keyboard steps, mobile/touch layout, and `prefers-reduced-motion`. There is currently no automated test script in `package.json`; the production build is the available automated project check.

## Publishing

The GitHub repository's default branch is `main`. For documentation or code updates, review the changed files, run the production build, commit the focused changes, and push the branch to the repository.
