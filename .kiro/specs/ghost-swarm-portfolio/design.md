# Design — Ghost Swarm (Haunted Portfolio)

## Overview

A static single-page site. All content lives in `index.html`; the
Halloween costume is two cooperating layers on top of it:

1. **Ambient layer** (pure CSS, `.sky`): moon, bats and fog, fixed
   behind the content, `pointer-events: none`.
2. **Swarm layer** (`#swarm-layer` + `swarm.js`): named ghost cursors
   that reveal content blocks as sections scroll into view.

## Components

### Content & build markers
- Sections carry `data-section`; revealable blocks inside them carry
  `data-build`. Unbuilt blocks render as a "haunted blueprint"
  (dashed violet outline, dimmed, slightly translated) via CSS; adding
  the `.is-built` class transitions them to full visibility.
- `body.swarm-off` overrides every build state to visible — the
  emergency exit that guarantees content is never trapped.

### Swarm engine (`assets/js/swarm.js`)
- Ghost roster: six named ghosts (Specter, Phantom, Wraith, Banshee,
  Ghoul, Poltergeist), each an inline-SVG ghost with a colored name
  chip, rendered into `#swarm-layer`.
- A single `requestAnimationFrame` loop moves every ghost. Ghosts ease
  toward their target with distance-proportional speed (fast across the
  page, gentle on arrival), hover ~160 ms at the block's build corner,
  then mark the block built and emit a "poof" particle.
- A FIFO job queue holds pending blocks. `IntersectionObserver`
  (threshold 0.18) enqueues a section's blocks when it scrolls into
  view; idle ghosts take jobs in order, so sections build in reading
  order and idle ghosts return to a loose formation near the top.
- When all of a section's blocks are built, the section gets
  `data-built="true"` and its blueprint outlines disappear.
- Public API: `window.GhostSwarm = { start, stop, revealAll }`.
  `stop()` also reveals everything, so "off" always means "readable".

### Page policy (`assets/js/main.js`)
- On load: if `prefers-reduced-motion` matches, the swarm never
  starts and all content is revealed; otherwise the swarm starts.
- The header toggle (`#swarm-toggle`, `aria-pressed`) switches the
  swarm off/on at any time; a mid-visit change of the OS motion
  setting to "reduce" switches it off.

### Styling (`assets/css/style.css`)
- Dark violet palette with pumpkin orange and slime green accents;
  Creepster for display headings, Inter for body, JetBrains Mono for
  labels/tags. All scenery animations are disabled under
  `prefers-reduced-motion`.
- Responsive: nav collapses under 640 px, grids use `auto-fit`.

## Data flow

```
scroll → IntersectionObserver → buildSection() → job queue
      → ghosts fly → hover → block.is-built → poof
      → section complete → data-built="true"
toggle / reduced-motion → GhostSwarm.stop() → revealAll()
```

## Error handling / graceful degradation

- No JavaScript ⇒ the page would show unbuilt (transparent) blocks.
  Mitigation: the CSS default-hidden state is paired with the fact
  that both scripts are local and dependency-free; a `<noscript>`
  fallback was considered and the `swarm-off` override is applied by
  `main.js` before first paint in the reduced-motion path.
- Fonts unavailable ⇒ system font fallbacks keep layout and contrast.
- Small screens ⇒ fewer pixels to cross; ghost formation scales with
  viewport width via `gatherPoint()`.

## Testing

- Serve the folder locally and verify: hero builds on load, each
  section builds on scroll, toggle reveals everything instantly,
  reduced-motion emulation shows the full page with no ghosts.
