# Design system

## Taste (read first)
- IS: **sharp** (editorial grid, huge serif display vs small mono labels, thin rules, no soft shadows), **alive** (reacts to cursor and scroll, never moves for no reason), **crafted** (grain, measured easing, every link has a hover).
- NEVER: corporate, template, cluttered.
- Feel in motion: quick start, long settle; snap, never bounce.
- Material: ink on black paper, faint film grain, graph-paper dots, terminal mono.
- Lines not to cross: no colours beyond black / greys / cream / orange (project screenshots excepted); no autoplay carousels; no scroll hijacking; content readable with JS off and with reduced motion.

## Tokens (src/app/globals.css)
| Token | Value | Use |
|---|---|---|
| --bg | #0a0a09 | page |
| --bg-2 | #111110 | alternate section, frames |
| --ink | #ede9e0 | primary text |
| --muted | #8a857b | body copy, labels |
| --dim | #4a4740 | numbers, decoration only (not for text that must be read) |
| --line | #22211e | 1px rules |
| --orange | #ff5f15 | the one accent: italic display words, live dots, hover |
| --cream | #ffffcd | big word, badges |

Type: Playfair Display (display, italic for the accent word) · Geist Sans (body) · Geist Mono (labels, `.label` = 0.72rem / 0.08em / uppercase). Display sizes are fluid `clamp()` per section; headings use tracking -0.03em, leading 0.85-0.9.
Spacing: horizontal page padding `--pad` = clamp(1.25rem, 4vw, 3.5rem); sections py-24 mobile / py-36 desktop.
Radius: 0 for structure (rules, grids), full for pills/buttons, 6-8px only for screenshot frames.

## Motion
- Durations: fast 0.25s (hover colour), mid 0.6s (underlines, clip), slow 1.1s (reveals).
- Easings: `--ease-out` cubic-bezier(.16,1,.3,1) for everything that arrives; `power3` for cursor follow; `none` for scrubbed scroll.
- Reveals: `[data-reveal]` gets `.is-in` once (Reveals.tsx). Children: `.reveal-line > span` (masked line rise) and `.fade`. Stagger with `--d`. Hidden only when `html.js` is present.
- Scroll: featured panels stick (md+), the covered panel scrubs to scale .92 / opacity .35; screenshots parallax ±6%. Nothing else is scrubbed.
- Reduced motion: all transitions collapse, cursor hidden, GSAP scroll effects not registered (gsap.matchMedia), marquee stops.

## Signature moment
Featured work stack: each new project is a full-height sticky panel with a browser frame (host + LIVE dot), grayscale screenshot that takes colour on hover, and a terminal line `$ deploy --prod -> host ready` that scrambles in when the panel arrives. Mobile: panels stack normally, no scramble, screenshot in colour.

## Components
Nav (anchor links + resume pill, mobile full menu) · Hero (magnetic grid canvas desktop / dot paper mobile, two-line name, portrait, intro, latest ships, skill marquee) · FeaturedWork · Archive (index list, cursor-trailing clip-path preview on desktop, inline thumbs on mobile) · Skills (ARIA tabs with arrow keys, grid of logos) · Wins (sticky heading + stats, list) · About footer (bio, links, BigWord "LET'S BUILD") · Cursor (dot + ring, label via `data-cursor`).

## Content
All copy and project data live in `src/data/content.ts`. Add a project there; new shipped work goes to `featured`, older to `archive`.
