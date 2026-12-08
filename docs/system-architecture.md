# System architecture

TimeScrub is a client-only Vite application. It has no framework, backend, image assets, or animation library. `index.html` provides the page shell; JavaScript creates the illustrated scene as inline SVG, while CSS styles the scene and reads its time-dependent state from custom properties on `:root`.

## Runtime flow

```mermaid
flowchart TD
    A[Scroll position] --> B[time.js: map scroll progress to 0–24 h]
    C[Scrubber or arrow key] --> D[ui.js: request a time]
    D --> E[time.js: set page scroll position]
    B --> F[main.js: update target time]
    E --> F
    F --> G[requestAnimationFrame: ease current time toward target]
    G --> H[sky.js: derive colors, sun/moon, shadows, and phase]
    G --> I[main.js: derive scene behavior]
    H --> J[CSS custom properties on :root]
    I --> J
    J --> K[SVG scene and CSS]
    G --> L[ui.js: update clock, phase, and slider accessibility]
```

Scrolling and direct UI input converge on the same time value. The animation loop interpolates toward the target, then updates CSS custom properties. The scene does not maintain a separate clock or independently animated version of time.

## Module responsibilities

| File | Responsibility |
| --- | --- |
| `index.html` | Page shell, scroll spacer, scene mount point, and accessible UI elements. |
| `style.css` | Layout, responsive styling, SVG presentation, reduced-motion rules, and a progressive scroll-timeline fade for the scroll hint. |
| `src/main.js` | Bootstrap, scroll listener, animation loop, and writing time-derived CSS variables. |
| `src/time.js` | Scroll-progress/time conversion, clamping, interpolation helper, and scroll positioning. |
| `src/sky.js` | Sky color keyframes, color interpolation, celestial arcs, light/shadow values, and phase labels. |
| `src/scene.js` | Procedural SVG: sky, clouds, stars, buildings, cafe, bus stop, tree, lamps, street, and composition layers. |
| `src/characters.js` | SVG character and vehicle construction. |
| `src/ui.js` | Clock formatting, scrubber pointer input, keyboard stepping, and accessible slider text. |

`scene.js` composes three street layers—distant skyline, middle buildings, and foreground street—and adds drifting cloud layers. `characters.js` provides reusable SVG groups that `scene.js` places into the composition.

## Time state and rendering

The page maps scroll progress to a time from `0` to `24` hours. The initial position is `05:00`, so the page begins about one fifth of the way through that range. Scrubber input and arrow keys also set a target by changing the scroll position. The animation loop uses a time-based lerp so the current time catches up smoothly.

`main.js` writes values such as `--time`, `--sky-top`, `--sun-x`, `--shadow-length`, `--light-intensity`, and `--star-opacity` to the root element. CSS consumes those values for SVG geometry, gradients, opacity, transforms, and lighting. `sky.js` supplies the sky/celestial calculations; `main.js` derives scene schedules such as window lighting and character visibility from the same current time.

The visual update path avoids per-frame layout reads. Clock text and slider accessibility attributes are only changed when their displayed minute or phase changes. Reduced-motion mode keeps time scrubbing available while stopping cloud drift and character/twinkle animation.
