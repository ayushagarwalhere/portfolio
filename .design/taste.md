# Taste profile

## Personality
IS
- **Sharp**: editorial grid, huge confident serif display type against small mono labels; hard edges, thin rules, no soft shadows.
- **Alive**: the page reacts to cursor and scroll (magnetic grid, image reveal on hover, scrubbed type), but never moves on its own for no reason.
- **Crafted**: grain, measured easings, real hover states on every link, numbers that line up.

NEVER
- **Corporate**: no SaaS hero, no gradient blobs, no "trusted by" logic.
- **Template**: no identical rounded cards with grey shadow, no particle hero, no fade-up on everything.
- **Cluttered**: one idea per screen; generous black space.

## Audience taste
Devs and recruiters who admire Linear, Vercel, Rauno/Paco-style personal sites and Awwwards portfolios. Trust comes from live links and real numbers, not adjectives. English, Indian context; dark UI is expected.

## Brand anchors
- Black background: keep (#0a0a0a, warmer near-black).
- Serif display (Playfair/Cormorant): evolve to one family, Playfair Display for display + Geist Mono for labels/body small.
- Orange #ff5f15 + cream #ffffcd from the PROJECTS word: keep as the only two accents.
- Grayscale portrait: keep, it becomes colour-on-hover.
- Magnetic dot grid + custom cursor: keep, they are the "alive" signal.

## Feel in motion
Precise and weighted: quick start, long settle (expo.out / cubic-bezier(.16,1,.3,1)), 0.6-1.1s for reveals, 0.25s for hovers. Snap, never bounce.

## Material and texture
Ink on black paper, faint film grain, graph-paper dots, terminal mono.

## Taste anchors
- Editorial magazine contents pages: big numbers, thin rules, index lists.
- Terminal deploy logs: status dots, timestamps, "LIVE".
- Awwwards dark portfolios with hover-to-reveal project lists.

## Lines not to cross
- No colour beyond black/grey/cream/orange (project screenshots excepted).
- No auto-playing carousels, no scroll hijacking that breaks native scroll.
- Content must be readable with JS off/reduced motion.
