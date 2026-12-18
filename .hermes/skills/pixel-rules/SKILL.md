---
name: pixel-rules
description: Frontend design rules for building good-looking, usable web UIs. Use when building, styling or reviewing any web interface - landing pages, heroes, pricing, dashboards, e-commerce, sign-in and onboarding, settings, blogs and docs, forms, tables, modals, dark mode, RTL and multilingual sites. Gives one visual preset to follow, Tailwind tokens, spacing and type scales, layout and component specs, data-fetching states, and a final anti-pattern checklist.
---

# pixel-rules

Modular frontend design rules. Load only the 2-3 files the task needs, never the whole folder.

## How to use
1. Read `index.md` in this folder. It has the always-apply rules, the routing table ("if you are building X, read these files") and the default tokens.
2. Load the 2-3 files the routing table names for the task.
3. Pick one preset from `aesthetics/` before writing markup, and keep it for the whole project.
4. Build with `layouts/` and `components/`; take tokens from `foundations/`.
5. Before finishing, run the final self-review in `anti-patterns.md` and fix every "no".

## Folder map
| Path | Use for |
|---|---|
| `index.md` | Start here: always-apply rules, routing table, default tokens |
| `foundations/` | Color, typography, spacing, elevation, motion, internationalization |
| `aesthetics/` | One visual preset per file |
| `layouts/` | Heroes, navigation, landing flow, dashboards, pricing, auth, settings, articles |
| `components/` | Buttons, cards, forms, tables, overlays and feedback |
| `workflow/` | Project memory and coding guidelines for any code change |
| `anti-patterns.md` | Generic AI-UI mistakes and the final checklist |

## Always
- Icons from one icon pack; never emoji or Unicode symbols as icons.
- Fonts from Google Fonts: `next/font/google` in Next.js, the Google Fonts CDN `<link>` elsewhere.
- Every data fetch renders loading, empty, error and data states.
- Real content only: no lorem ipsum, invented stats, reviews or logos.
