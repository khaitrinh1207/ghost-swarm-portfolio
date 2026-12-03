---
inclusion: always
---

# Tech steering — Ghost Swarm (Haunted Portfolio)

## Stack

- Plain static site: one `index.html`, one stylesheet
  (`assets/css/style.css`), two scripts (`assets/js/swarm.js`,
  `assets/js/main.js`). No build step, no framework, no bundler — the
  repo must run by opening `index.html` or serving the folder, and must
  deploy to GitHub Pages as-is.
- Vanilla JavaScript only (ES5-compatible style in the swarm engine so
  it runs anywhere). No runtime dependencies; fonts are the only
  external request and the page must remain fully usable without them.

## Architecture boundaries

- `swarm.js` owns the effect: ghost cursors, the build queue,
  IntersectionObserver wiring. It exposes exactly one global,
  `window.GhostSwarm` (`start`, `stop`, `revealAll`).
- `main.js` owns policy: the on/off toggle and the reduced-motion
  decision. The engine never decides policy; the page never reaches
  into engine internals.
- Buildable blocks are marked with `data-build`; sections with
  `data-section`. No content may exist only inside JavaScript — the
  HTML is the source of truth, the swarm only reveals it.

## Accessibility (non-negotiable)

- `prefers-reduced-motion: reduce` ⇒ no swarm, no ambient animation,
  all content visible immediately.
- A visible toggle (`#swarm-toggle`, `aria-pressed`) turns the effect
  off and reveals everything; state must be obvious from the label.
- The swarm layer is `aria-hidden` and `pointer-events: none`; ghosts
  never intercept clicks or obscure focus order.
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`)
  and a logical heading order, Halloween theme notwithstanding.

## Repository hygiene

- The `.kiro/` directory is part of the deliverable and must NEVER be
  gitignored (Kiroween requirement). The `protect-kiro-dir` hook guards
  this.
- MIT license in `LICENSE`; any reused code is disclosed in `README.md`.
