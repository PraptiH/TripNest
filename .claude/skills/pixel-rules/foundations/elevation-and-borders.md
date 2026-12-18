# Elevation, Borders, Radius

Load when: styling cards, panels, popovers, glass effects, or fixing "flat" / "heavy" UI.
Pair with: `foundations/color-systems.md`, `components/cards-and-containers.md`.

## Choose one depth strategy per product
| Strategy | Looks like | Use for |
|---|---|---|
| **Hairline borders** | 1px `border-border`, no shadow | Dev tools, dashboards, editorial, dark mode |
| **Soft shadows** | Layered low-opacity shadow, border optional | Consumer SaaS, e-commerce, light mode |
| **Hard offset shadow** | `4px 4px 0 #111` + 2px border | Bold / neo-brutalist startups only |
Do not stack heavy border + heavy shadow + gradient on the same card.

## Border rules
- Default hairline: `1px`; light `#E2E8F0` (slate-200), dark `rgb(255 255 255 / 0.08)`–`0.12`.
- Input/control borders must reach 3:1 against the background (WCAG 1.4.11): light `#94A3B8`, dark `#64748B`. Card hairlines may be lighter (decorative).
- Top-edge highlight on dark cards: `shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]` adds subtle depth.
- Dividers: `divide-y divide-border`; prefer spacing over dividers when possible.

## Shadow scale (light mode, layered, tinted with ink color)
~~~css
@theme {
  --shadow-xs: 0 1px 2px rgb(15 23 42 / 0.05);
  --shadow-sm: 0 1px 2px rgb(15 23 42 / 0.06), 0 1px 3px rgb(15 23 42 / 0.1);
  --shadow-md: 0 4px 6px -1px rgb(15 23 42 / 0.08), 0 2px 4px -2px rgb(15 23 42 / 0.06);
  --shadow-lg: 0 12px 24px -6px rgb(15 23 42 / 0.12), 0 4px 8px -4px rgb(15 23 42 / 0.06);
  --shadow-xl: 0 24px 48px -12px rgb(15 23 42 / 0.18);
}
~~~
- Usage: cards `shadow-sm` → hover `shadow-md`; dropdowns/popovers `shadow-lg`; modals `shadow-xl`; sticky nav `shadow-xs` after scroll.
- Rules: blur ≈ 2–3× y-offset; opacity ≤ 0.18; always tint (slate/ink), never `rgb(0 0 0 / 0.5)`; use negative spread on large shadows to keep them from bleeding sideways.
- **Dark mode**: skip shadows for elevation; lighten the fill (+4–6% lightness) + hairline border. Glow shadows (`0 0 40px accent/0.25`) only for one hero focal point.

## Border-radius harmony
- Pick one radius family; derive the rest. **Nested radius = outer − padding** (card 16px with 8px padding → inner image 8px).
| Personality | Controls (buttons, inputs) | Cards | Large panels / bento | Pills |
|---|---|---|---|---|
| Sharp / editorial | 2–4px (`rounded-sm`) | 4–6px | 8px | — |
| Neutral SaaS | 8px (`rounded-lg`) | 12px (`rounded-xl`) | 16px (`rounded-2xl`) | `rounded-full` for badges |
| Friendly / bento | 12px (`rounded-xl`) | 20px | 24–32px (`rounded-3xl`) | `rounded-full` buttons OK |
- Never mix round-full buttons with sharp inputs or 4px cards with 24px modals.
- Avatars: `rounded-full`; product images in luxury shops: `rounded-none` or `rounded-sm`.

## Glassmorphism (use sparingly; Dribbble's Glassmorphism tag is large but mostly mobile/dashboards over colorful backgrounds)
~~~html
<div class="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl
            shadow-[0_8px_32px_rgb(0_0_0/0.12)] supports-[not(backdrop-filter)]:bg-slate-900/90">
~~~
- Needs a colorful or image backdrop behind it; on flat backgrounds it just looks washed out.
- Blur 12–24px (`backdrop-blur-md` to `backdrop-blur-2xl`); fill alpha 6–20% on dark, 40–70% on light.
- **Text on glass must still hit 4.5:1** against the *worst* part of the backdrop; add a scrim (`bg-black/30`) if unsure.
- Limit to 1–2 layers per screen (navbar, one hero card). Backdrop blur is GPU-heavy; avoid on long scrolling lists.
- Always provide the `supports-[not(backdrop-filter)]` solid fallback.

## Do / Don't
| Do | Don't |
|---|---|
| Hairline + `shadow-sm` on light cards | `shadow-2xl` on every card |
| Radius scale of 3 values | 6 different radii on one page |
| Tint shadows with the ink hue | Pure black shadows at 40–50% |
| Lighter fill for higher elevation in dark mode | Black drop shadows on black |
| Inner radius = outer − padding | Same radius inside and outside |
