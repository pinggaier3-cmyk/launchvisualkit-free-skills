---
name: high-contrast-pricing-grid
description: Build a conversion-focused 3-tier pricing grid for indie SaaS and digital kits with clear price anchoring, tabular numerals, and a spotlighted flagship offer.
license: MIT
---

# High-Contrast 3-Tier Pricing Grid

Remove decision paralysis by giving one tier unmistakable visual priority.

## Architecture Rules
1. **Grid**: `grid-template-columns: 1fr 1.08fr 1fr` on desktop so the recommended tier naturally commands slightly more visual weight.
2. **Spotlight Treatment**: Apply a subtle top-down amber or emerald tint (`linear-gradient(180deg, rgba(245,158,11,0.12), #111114 45%)`) and `1px solid rgba(245,158,11,0.5)` border ONLY to the recommended card.
3. **Price Typography**: Use `font-variant-numeric: tabular-nums`, bold weight (`750`), and pair the cadence (`/yr` or `one-time`) in muted `#A1A1AA`.
4. **Feature Cap**: Maximum 5 concrete deliverables per tier. Every bullet must state a tangible artifact (e.g., "All 16 SKILL.md files + commercial license"), never vague fluff.
5. **Trust Strip**: Place payment security, instant delivery, and refund link directly beneath the grid in 1 clean horizontal line.
