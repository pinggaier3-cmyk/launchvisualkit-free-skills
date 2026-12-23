---
name: interactive-3d-launch-card
description: Generate a studio-lit 3D tilted product launch showcase card with specular top-left rim lighting, lifted inner UI panel, soft ground shadow, and floating metric chips. Exports cleanly at 1600x900 and 1200x630.
license: MIT
---

# Interactive 3D Tilting Launch Card

Treat the launch card like a studio photograph of a physical glass/anodized slab.

## Lighting & Perspective Rules
1. **Stage**: Radial studio vignette from top-left (`radial-gradient(circle at 22% 18%, #1e293b 0%, #09090B 68%)`).
2. **Primary Card Transform**: Subtle controlled tilt — `perspective(1100px) rotateY(-10deg) rotateX(6deg)`. Never exceed 14deg or text becomes unreadable.
3. **Specular Edge**: Use `border: 1px solid rgba(255,255,255,0.18)` plus `box-shadow: inset 0 1px 0 rgba(255,255,255,0.28), 0 28px 60px rgba(0,0,0,0.75)`.
4. **Depth Layers**:
   - Layer 1: Tilted chassis with release badge, bold 5–7 word headline, and domain.
   - Layer 2: Lifted inner UI panel (dark hairline card showing real product state).
   - Layer 3: 1–2 small floating metric chips (e.g., `↑ 4.2x CTR`, `11ms p99`) offset cleanly at the lower-right corner.
5. **Interactive Mode**: Optional pointer-move tilt clamped to ±6deg with smooth `transition: transform 180ms ease-out`, plus a `?still=1` query mode for crisp static screenshot exports.
