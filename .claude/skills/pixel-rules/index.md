# pixel-rules: Frontend Design Knowledge Base for AI Agents

Purpose: modular rules so an agent can design good-looking, usable frontends by loading only what it needs. Combines Dribbble-derived visual taste (see `sources.md`) with practical UI/UX engineering and Tailwind CSS tokens. Tailwind v4 syntax shown (`@theme`); v3 notes are inline.

## Quick-start rules (always apply)
1. **Choose one preset** from `aesthetics/` before writing markup. Never mix presets.
2. **Tokens, not hex**: use semantic tokens (`bg-bg`, `text-fg`, `text-muted`, `bg-accent`) from `foundations/color-systems.md`.
3. **One accent, one primary CTA per view.** CTA is the most saturated element.
4. **Spacing from the 4/8 scale** only. Sections `py-16 md:py-24 lg:py-32`, cards `p-6`, container `max-w-7xl px-4 sm:px-6 lg:px-8`.
5. **Contrast**: text 4.5:1 (large 3:1); input borders/focus rings 3:1.
6. **Type**: ≤2 families, H1 `text-5xl+` tight tracking, body 16–18px, measure ≤ 65ch.
7. **Every interactive element** has hover, focus-visible, active, disabled (+ loading when async).
8. **Mobile-first**: design at 375px, tap targets ≥ 44px, no hover-only info.
9. **Real content**: subject-verb-object headlines, no lorem, no invented stats/logos.
10. **Icons from one icon pack** (Lucide, Heroicons, Phosphor or Tabler) as SVG components. Never emoji, Unicode symbols (`✓ ★ → •`) or ASCII art as icons.
11. **Fonts from Google Fonts**: Next.js → `next/font/google`; any other stack → Google Fonts CDN `<link>` with `preconnect` and `display=swap`. Never local font files (`foundations/typography.md`).
12. **Every API call or data fetch renders four states**: loading, empty, error, data (`components/overlays-and-feedback.md`).
13. **Finish with** `anti-patterns.md` final self-review.

## Routing table: "If you are building X, read these first"
| Building | Read first (2–3 files) | Then if needed |
|---|---|---|
| SaaS landing page | `aesthetics/clean-saas.md` · `layouts/hero-sections.md` · `layouts/landing-page-flow.md` | `layouts/pricing-and-conversion.md`, `components/buttons-and-actions.md` |
| Developer tool / API / AI infra site | `aesthetics/dark-dev-tool.md` · `layouts/hero-sections.md` · `foundations/color-systems.md` | `components/tables-and-data.md` |
| Portfolio / studio / blog | `aesthetics/editorial-minimal.md` · `foundations/typography.md` · `foundations/spacing-and-grid.md` | `layouts/navigation-and-footers.md` |
| Startup / consumer app / event | `aesthetics/bold-startup.md` · `layouts/hero-sections.md` · `foundations/motion-and-polish.md` | `components/cards-and-containers.md` |
| Online store / beauty / fashion | `aesthetics/ecommerce-luxury.md` · `components/cards-and-containers.md` · `layouts/landing-page-flow.md` | `components/forms-and-inputs.md` |
| Feature grid / product overview | `aesthetics/bento-product.md` · `components/cards-and-containers.md` · `foundations/elevation-and-borders.md` | `foundations/motion-and-polish.md` |
| Dashboard / admin / app shell | `layouts/dashboards-and-apps.md` · `components/tables-and-data.md` · `components/overlays-and-feedback.md` | preset `clean-saas` or `dark-dev-tool` |
| Pricing page | `layouts/pricing-and-conversion.md` · `components/cards-and-containers.md` · `components/buttons-and-actions.md` | — |
| Navbar / footer / mobile menu | `layouts/navigation-and-footers.md` · `components/buttons-and-actions.md` | `foundations/spacing-and-grid.md` |
| Forms: signup, checkout, settings | `components/forms-and-inputs.md` · `components/buttons-and-actions.md` · `components/overlays-and-feedback.md` | — |
| Dark mode / theming | `foundations/color-systems.md` · `foundations/elevation-and-borders.md` | `aesthetics/dark-dev-tool.md` |
| Polish / review pass | `anti-patterns.md` · `foundations/motion-and-polish.md` | — |
| Glass / blur effects | `foundations/elevation-and-borders.md` | `anti-patterns.md` |
| Sign-in / sign-up / password reset / onboarding | `layouts/auth-and-onboarding.md` · `components/forms-and-inputs.md` · `components/buttons-and-actions.md` | `components/overlays-and-feedback.md` |
| Settings / account / profile pages | `layouts/settings-and-profile.md` · `components/forms-and-inputs.md` · `layouts/dashboards-and-apps.md` | `components/tables-and-data.md` |
| Blog post / article / docs page | `layouts/articles-and-prose.md` · `foundations/typography.md` · `aesthetics/editorial-minimal.md` | `components/cards-and-containers.md` |
| Multilingual / RTL / locale formatting | `foundations/internationalization.md` · `foundations/typography.md` | `foundations/spacing-and-grid.md` |
| Starting work in a project / structural change | `workflow/project-memory.md` | — |
| Writing, reviewing or refactoring code | `workflow/coding-guidelines.md` | `workflow/project-memory.md` |

## Workflow for agents
1. Read the project's `.agents/memory/` (see `workflow/project-memory.md`); classify the task using the table; load ≤3 files.
2. Pick a preset; copy its token block into `globals.css` (or `tailwind.config`).
3. Build layout (`layouts/`), compose with `components/`.
4. Run the checklist in `anti-patterns.md`. Fix before delivering.
5. If the user supplied brand colors/fonts, keep the preset's *structure* (spacing, radius ratios, hierarchy) and swap tokens; re-check contrast.

## Directory map
| Path | Contents |
|---|---|
| `foundations/` | `color-systems` · `typography` · `spacing-and-grid` · `elevation-and-borders` · `motion-and-polish` · `internationalization` |
| `aesthetics/` | `clean-saas` · `dark-dev-tool` · `editorial-minimal` · `bold-startup` · `ecommerce-luxury` · `bento-product` |
| `layouts/` | `hero-sections` · `navigation-and-footers` · `landing-page-flow` · `dashboards-and-apps` · `pricing-and-conversion` · `auth-and-onboarding` · `settings-and-profile` · `articles-and-prose` |
| `components/` | `buttons-and-actions` · `cards-and-containers` · `forms-and-inputs` · `tables-and-data` · `overlays-and-feedback` |
| `workflow/` | `project-memory` · `coding-guidelines` |
| `anti-patterns.md` | Generic-AI-UI mistakes and exact fixes |
| `sources.md` | Verified Dribbble and reference URLs |
| `SKILL.md` | Skill manifest for `npx skills add` |

## Conventions
- Tailwind classes are in `inline code`; CSS variables in fenced blocks. Hex values are WCAG-checked where a ratio is stated.
- "Dribbble signals" in presets describe patterns seen in Dribbble categories/articles; palettes and pairings are curated recommendations, not scraped values.
- Defaults when unspecified: preset `clean-saas`, light mode, Inter, `rounded-xl` cards, blue accent `#2563EB`.
## Versioning
Knowledge base v0.1 (Dec 2026). Update presets when a style trend changes; keep each file 60–140 lines so any 2–3 files fit comfortably in an agent's context.
## Token cheat sheet (defaults)
| Token | Light | Dark |
|---|---|---|
| `bg` | `#FFFFFF` | `#0B1220` |
| `surface` | `#F8FAFC` | `#111A2E` |
| `fg` / `muted` | `#0F172A` / `#475569` | `#F1F5F9` / `#94A3B8` |
| `accent` / `accent-fg` | `#2563EB` / `#FFFFFF` | `#60A5FA` / `#0B1220` |
Presets override these; full CSS variable block in `foundations/color-systems.md`.
