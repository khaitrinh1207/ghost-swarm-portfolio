# 👻 Ghost Swarm — Haunted Portfolio

A personal portfolio wearing a Halloween costume, built for the
**Kiroween 2026** hackathon (Costume Contest).

**Live idea in one line:** as you scroll, a swarm of named ghost cursors —
Specter, Phantom, Wraith, Banshee, Ghoul and Poltergeist — flies in
formation and *builds* each section of the portfolio right in front of you:
hero, about, skills, projects, contact.

The costume is functional, not just decorative. The swarm is a reading
guide: it reveals content in reading order, block by block, and a section
only counts as "built" once everything in it is visible and interactive.
Fog, bats and a full moon set the mood from the background layer, while
the text itself stays high-contrast and readable at all times.

## The portfolio itself

Ghost Swarm presents **Trinh Cong Khai**, a full-stack developer working
with Node.js/NestJS, Next.js and Java Spring Boot — skills, representative
projects and contact links included, no jump scares in the content.

## Accessibility

- A visible **Ghost Swarm on/off toggle** in the header reveals the whole
  page instantly.
- `prefers-reduced-motion` is respected: no swarm, no ambient animation,
  everything visible from the first paint.
- The swarm layer is `aria-hidden` and never intercepts clicks.
- With JavaScript disabled, a `<noscript>` fallback keeps the full
  portfolio readable.

## Run it

No build step, no dependencies:

```bash
# Option 1: just open the file
open index.html            # or double-click it

# Option 2: serve the folder (recommended, matches production)
npx serve .
# then visit http://localhost:3000
```

Deploys as-is to GitHub Pages or any static host.

## Project structure

```
.
├── index.html                  # All content; blocks marked data-build
├── assets/
│   ├── css/style.css           # Haunted theme + build states + scenery
│   └── js/
│       ├── swarm.js            # Ghost swarm engine (window.GhostSwarm)
│       └── main.js             # Toggle + reduced-motion policy
├── .kiro/                      # How this was built with Kiro (see below)
│   ├── steering/               # Product & tech steering rules
│   ├── specs/ghost-swarm-portfolio/
│   │   ├── requirements.md     # User stories + acceptance criteria
│   │   ├── design.md           # Architecture of the costume
│   │   └── tasks.md            # Implementation checklist
│   ├── hooks/protect-kiro-dir.json
│   └── settings/mcp.json
├── LICENSE                     # MIT
└── README.md
```

## How Kiro was used

This project was built spec-driven with Kiro:

- **Steering** (`.kiro/steering/`): `product.md` pins the governing rule
  — *the spooky layer must enhance the function of the page* — plus
  content rules; `tech.md` pins the stack (static, vanilla JS, no build
  step), the engine/policy split between `swarm.js` and `main.js`, and
  the non-negotiable accessibility requirements.
- **Specs** (`.kiro/specs/ghost-swarm-portfolio/`): requirements written
  as user stories with WHEN/THE SYSTEM SHALL acceptance criteria, a
  design doc describing the swarm engine (job queue, IntersectionObserver,
  eased flight, build states), and a task list tracked against the actual
  implementation.
- **Hooks** (`.kiro/hooks/protect-kiro-dir.json`): an agent hook that
  fires whenever `.gitignore` is edited and checks that `.kiro/` is never
  excluded from git — a small guard for a real submission requirement.

## Disclosure

- The ghost-swarm concept was prototyped earlier by the same author in an
  internal cursor-swarm experiment for his own site (khaitc.dev), inspired
  by the MIT-licensed `cursor-swarm` package
  (github.com/Ricco-Mallick/Swarm-Cursor-component). That experiment was a
  design reference only: **all code in this repository was written fresh
  for this hackathon** as a dependency-free vanilla JS implementation,
  and no code from the original "Swarm" demo by Joel Califa or the
  "Swarm Rebuild" extension is used (those have no open-source license).
- Portfolio content (bio, skills, project descriptions) is the author's
  own. Project entries describe representative work in his stack.

## License

MIT — see [LICENSE](LICENSE). Copyright (c) 2026 Trinh Cong Khai.
