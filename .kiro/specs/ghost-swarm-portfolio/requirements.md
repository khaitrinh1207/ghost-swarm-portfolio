# Requirements — Ghost Swarm (Haunted Portfolio)

## Introduction

A single-page portfolio for Trinh Cong Khai, full-stack developer,
presented as a Kiroween 2026 Costume Contest entry: the page wears a
Halloween costume in which a swarm of named ghost cursors assembles each
section as the visitor scrolls. The spooky layer must strengthen the
page's real job — guiding a visitor through the portfolio in order —
and must never block access to the content.

## User stories & acceptance criteria

### 1. Scroll-driven swarm building
As a visitor, I want the page to reveal itself section by section as I
scroll, so that my eye is led through the portfolio in reading order.

- WHEN a section enters the viewport, THE SYSTEM SHALL dispatch ghost
  cursors to that section's blocks and reveal them one by one.
- WHEN every block in a section is revealed, THE SYSTEM SHALL mark the
  section as built and leave its content fully interactive.
- WHEN the page first loads, THE SYSTEM SHALL gather the ghost cursors
  around the hero headline, then build the hero section.

### 2. Named ghost cursors in formation
As a visitor, I want the cursors to feel like a team, so the effect
reads as a "swarm" rather than random decoration.

- THE SYSTEM SHALL render at least five ghost cursors, each with a
  distinct name label (e.g. Specter, Phantom, Wraith).
- WHEN a ghost finishes building a block, THE SYSTEM SHALL show a small
  visual "poof" at the build point.
- WHEN ghosts are idle, THE SYSTEM SHALL drift them back to a loose
  formation instead of parking them on top of content.

### 3. Real portfolio content
As a prospective client, I want to learn who the developer is and what
he can build, so I can decide to contact him.

- THE SYSTEM SHALL present the author's name (Trinh Cong Khai), role
  (Full-Stack Developer), an About section, a Skills section covering
  Node.js/NestJS, Next.js and Java Spring Boot, a Projects section, and
  a Contact section with working links (website, GitHub, email).

### 4. Halloween atmosphere that serves the content
As a visitor, I want a memorable haunted look that never hurts
readability.

- THE SYSTEM SHALL render a dark theme with ambient scenery (moon,
  bats, fog) confined to a background layer.
- THE SYSTEM SHALL keep body text at high contrast against its
  background in every section, built or not.

### 5. Accessibility & visitor control
As a visitor who dislikes motion, I want the effect to respect me.

- WHEN the visitor's system requests reduced motion, THE SYSTEM SHALL
  show all content immediately with no swarm and no ambient animation.
- THE SYSTEM SHALL provide a visible toggle that turns the swarm off
  and reveals all content at once; turning it back on SHALL resume the
  swarm for any unbuilt sections.
- THE SYSTEM SHALL ensure the swarm layer never intercepts pointer
  events or appears in the accessibility tree.

### 6. Zero-friction delivery
As the author, I want the site to deploy anywhere static files are
served.

- THE SYSTEM SHALL run with no build step: opening `index.html` or
  serving the folder SHALL produce the full experience.
- THE SYSTEM SHALL NOT require any runtime dependency beyond the page's
  own HTML/CSS/JS (fonts degrade gracefully if unavailable).
