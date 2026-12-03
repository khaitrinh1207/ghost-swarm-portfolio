# Tasks — Ghost Swarm (Haunted Portfolio)

## 1. Project skeleton
- [x] 1.1 Create the static site skeleton: `index.html`, `assets/css/`,
      `assets/js/` — no build step
- [x] 1.2 Add MIT `LICENSE` (Trinh Cong Khai, 2026) and a `.gitignore`
      that does NOT exclude `.kiro/`

## 2. Portfolio content
- [x] 2.1 Hero section: name, role, tagline, calls to action
- [x] 2.2 About section with the author's real background and stack
- [x] 2.3 Skills section: Backend / Frontend / Tools & Ops cards
- [x] 2.4 Projects section with four representative projects
- [x] 2.5 Contact section with website, GitHub and email links
- [x] 2.6 Mark every revealable block with `data-build` and every
      section with `data-section`

## 3. Halloween costume (ambient layer)
- [x] 3.1 Dark violet theme with pumpkin/slime accents and display
      typography
- [x] 3.2 CSS scenery: moon, flying bats, drifting fog — background
      layer only, pointer-events disabled
- [x] 3.3 "Haunted blueprint" unbuilt state (dashed outline, dimmed)
      for blocks awaiting the swarm

## 4. Swarm engine
- [x] 4.1 Ghost cursor component: inline SVG ghost + colored name chip
      (Specter, Phantom, Wraith, Banshee, Ghoul, Poltergeist)
- [x] 4.2 Animation loop with eased flight, hover-and-build dwell and
      "poof" particle on completion
- [x] 4.3 Job queue + IntersectionObserver: sections build in reading
      order as they scroll into view; idle ghosts regroup in formation
- [x] 4.4 Section completion tracking (`data-built="true"`)
- [x] 4.5 Public API `window.GhostSwarm { start, stop, revealAll }`

## 5. Accessibility & control
- [x] 5.1 Header toggle with `aria-pressed` that stops the swarm and
      reveals all content
- [x] 5.2 `prefers-reduced-motion` handling: no swarm, no ambient
      animation, content visible immediately; react to mid-visit changes
- [x] 5.3 Swarm layer `aria-hidden` + `pointer-events: none`

## 6. Kiro workflow artifacts
- [x] 6.1 Steering files: `.kiro/steering/product.md`,
      `.kiro/steering/tech.md`
- [x] 6.2 Spec set: requirements / design / tasks (this file)
- [x] 6.3 Agent hook `.kiro/hooks/protect-kiro-dir.json` guarding
      `.gitignore` against excluding `.kiro/`
- [x] 6.4 `.kiro/settings/mcp.json` workspace settings placeholder

## 7. Docs & verification
- [x] 7.1 `README.md` with run instructions, structure, "How Kiro was
      used" and a Disclosure section for reused work
- [x] 7.2 Local verification with a static server: page loads, swarm
      builds sections, toggle works
- [ ] 7.3 Deploy to GitHub Pages and record the live URL
- [ ] 7.4 Record the <3 minute demo video
