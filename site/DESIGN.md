# Regline design guidelines

Version 1.0 · 2026-12-28. Resource center implementation; visual identity is inherited from the current Regline product. New usage guidance is a proposed standard, not a claim of a previously approved design specification.

## Foundation
Regline should feel precise, restrained and legible; the regulatory material is the subject, not the interface. Keep the original monogram (dark container and light linework), system sans UI and neutral palette. Use editorial serif only where compatible with the document rendering contract. Avoid decorative effects, unrelated colors or imitation of authority identities.

## Brand voice
The owner-selected Korean tagline is “개정의 흐름을 한눈에”. English counterpart: “See regulatory changes at a glance.” Keep the meaning across localization: revision history becomes easy to grasp, without claiming official authority or complete coverage. Regline is a general regulation brand, not an automotive-only brand. Use a broad brand title such as “Regline | 개정의 흐름을 한눈에” and the equivalent localized tagline in browser and share metadata. Describe current automotive coverage (UNR, UN GTR and EU vehicle rules) accurately as the corpus scope, not the full brand scope.

## Identity
The exact public icon SVG and PNGs are distributed unchanged. Light/dark lockups combine the existing icon with the name in system typography; their live-text SVGs may vary by platform. Use the original icon where pixel-exact portability is necessary. Proposed spacing: 0.25 symbol widths; general UI minimum 24px, 16px favicon exception. Maintain proportions, no recoloring or distortion. Use “Regline” casing.

## Semantic tokens
| Role | Value | Use |
|---|---|---|
| Ink/primary | #1c1c1c | Header, button, symbol field |
| Text | #262626 | Primary content |
| Muted | #686868 | Supporting text |
| Border | #dfdfdf | Decorative separation only |
| Field | #f2f2f2 | Neutral tint |
| Paper | #ffffff | Reading surface |
| Added | #246145 / #dfefdf | Addition text/surface |
| Removed | #9a3540 / #f9e3e4 | Removal text/surface |
| Warning | #835117 / #faf0dc | Warning text/surface |
| Focus | #404040 | Focus outline on light surfaces |

The site's main theme is light. Dark is a fixed identity specimen, not a claim that the entire product supports a new dark theme. Symbols must not be recolored by theme. All status cues have text/shape as well as colors. Normal text contrast ≥4.5, large text/essential graphic ≥3. Use semantic tokens rather than duplicate component literals. Quiet decorative boundaries are not control boundaries.

## Interaction & composition
4/8px rhythm; responsive columns, 1160px max for this center. Use medium/semibold headings, regular body, visible focus, underlined links, no unsolicited motion. Preferred touch hitbox 44px; user zoom and narrow width supported. Normal link hover underlines; primary action hover uses #3b3b3b; dark specimens remain non-interactive. No fixed sticky layer obscures content. Reduced-motion preferences disable smooth scrolling.

## References
- [GitHub Brand Toolkit — Logo](https://brand.github.com/foundations/logo): downloadable mark, lockup and clear-space distinction; adopt the separation, not GitHub artwork or exact ratios.
- [GOV.UK Design System — Styles](https://design-system.service.gov.uk/styles/): public-facing style guidance anchored in operational UI; publish small set of foundations, not a separate component platform.
- [USWDS — Design tokens](https://designsystem.digital.gov/design-tokens/): consistent typography, spacing, semantic tokens; preserve current Regline values.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/): contrast, keyboard, responsive reflow, non-color cues. Pair measurement is not full conformance.

## Governance
The Regline public symbol is the canonical asset. Publish new variants only after identity review. Keep this center aligned with public site and product tokens; update source, actual exports and usage rules in one reviewed change. Do not publish private product source, credentials or unlicensed regulatory materials.

### Pair measurements
Calculated with WCAG sRGB relative luminance (2026-12-28). Normal text combinations all pass 4.5:1; focus colors exceed 3:1 on applicable light surfaces.

| Foreground / Background | Ratio |
|---|---:|
| #262626 / #FFFFFF | 15.134 |
| #686868 / #FFFFFF | 5.572 |
| #686868 / #F2F2F2 | 4.978 |
| #F2F2F2 / #1C1C1C | 15.223 |
| #FFFFFF / #3B3B3B | 11.202 |
| #246145 / #DFEFDF | 6.113 |
| #9A3540 / #F9E3E4 | 5.794 |
| #835117 / #FAF0DC | 5.885 |
| #404040 / #FFFFFF | 10.368 |
| #404040 / #F2F2F2 | 9.262 |

Do not use #DFDFDF for text or essential control outlines.
