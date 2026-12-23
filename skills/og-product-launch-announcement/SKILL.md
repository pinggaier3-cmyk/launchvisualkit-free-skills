---
name: og-product-launch-announcement
description: Generate a crisp 1200x630 Open Graph (og:image) launch card in standalone HTML or SVG with thumb-stopping typography, release badge, and a cropped product UI preview.
license: MIT
---

# Product Launch Announcement OG Card (1200×630)

Design Open Graph images that stay legible when X, Slack, or Discord scales them down to 300px wide.

## Exact Geometry
- Artboard: `1200px × 630px` (exact 1.905:1 ratio), `overflow: hidden`.
- Outer safe padding: `64px` on all sides (prevents platform corner-rounding from clipping text).
- Split grid: `1.15fr 0.85fr` with `48px` gap.

## Content Hierarchy
1. **Left Column**:
   - Top status pill in monospace (e.g. `NOW LIVE · v1.0`), 18px font.
   - Headline: 56px–64px, weight 700, tracking `-0.035em`, max 6 words (never wrap past 3 lines).
   - 1-line proof subtitle (24px, `#A1A1AA`).
   - Bottom-aligned domain in crisp monospace (`yourproduct.com`).
2. **Right Column**:
   - Single elevated UI card (`#111114`, `1px solid rgba(255,255,255,0.14)`) showing a clean simplified miniature of your product — no tiny unreadable 8px body text.
