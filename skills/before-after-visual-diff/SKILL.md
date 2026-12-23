---
name: before-after-visual-diff
description: Build a high-contrast Before/After comparison card that makes latency drops, UI redesigns, or workflow upgrades instantly obvious in one glance.
license: MIT
---

# Before / After Visual Diff Card

Make the improvement unmistakable in under 2 seconds.

## Design Mechanics
1. **Asymmetric Visual Weight**:
   - Left ("Before") pane sits at `opacity: 0.72` on a slightly muted surface with a restrained coral-red pill (`rgba(239,68,68,0.12)`, text `#EF4444`).
   - Right ("After") pane sits at full contrast with a crisp `1px solid rgba(52,211,153,0.35)` border and an emerald delta pill (e.g., `-97%`, `3.8x faster`).
2. **Paired Anchor Metric**: Both sides MUST show the exact same metric in identical tabular font size so the eye immediately computes the delta.
3. **Visual Bar or Mini-UI Proof**: Pair the numeral with a proportional progress bar or cropped UI diff underneath.
4. **Responsive**: Side-by-side `1fr 1fr` on desktop, vertical stack on mobile below `640px`.
