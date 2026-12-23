---
name: editorial-dark-saas-hero
description: Build a high-craft, precision dark editorial SaaS launch hero with near-black obsidian surfaces, 1px hairline borders, tight display typography, and a real product UI preview instead of generic AI gradients.
license: MIT
---

# Editorial Dark SaaS Launch Hero

Create a developer-grade product launch hero that feels authored by a senior design engineer.

## Non-Negotiable Visual Rules
1. **Canvas & Surface Tokens**:
   - Page background: `#09090B` (obsidian, never pure `#000` or navy-purple).
   - Elevated UI surface: `#111114` with `1px solid rgba(255, 255, 255, 0.09)`.
   - Primary text: `#FAFAFA`, secondary copy: `#A1A1AA`, metadata: `#71717A`.
   - Accent: ONE restrained status accent (`#34D399` emerald or `#F59E0B` amber) used only for live indicators and active highlights.
2. **Typography**:
   - Display headline: `clamp(2.5rem, 5vw, 4.25rem)`, weight `650`, line-height `1.06`, letter-spacing `-0.035em`.
   - Monospace accents (`JetBrains Mono`, `ui-monospace`) for version badges, CLI commands, and latency numbers with `font-variant-numeric: tabular-nums`.
3. **Layout Structure**:
   - Minimal 56px top bar with brand mark, 3–4 links, and a single crisp primary CTA.
   - Asymmetric 2-column hero (`1.05fr 0.95fr` on desktop) OR centered tight headline above a wide real UI showcase frame.
   - Right/lower stage MUST show a real product artifact (API trace waterfall, live diff, SQL output, or deployment log) — NEVER abstract blobs, stock laptops, or generic rocket icons.
4. **Anti-Slop Guardrails**:
   - Ban purple-pink gradients, neon glow drop-shadows, "Supercharge / Revolutionize / Unleash" buzzwords, and fake logo clouds.
   - Keep headline under 9 words and subheadline under 22 words.

## Output Checklist
- Single self-contained HTML + CSS (or React/Tailwind component) with responsive mobile stack below `860px`.
- Interactive CLI copy button (`npx <tool> init`) and real hover states on the UI preview rows.
