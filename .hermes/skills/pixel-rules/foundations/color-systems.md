# Color Systems

Load when: choosing a palette, wiring light/dark mode, fixing "flat" or "muddy" UI.
Pair with: `foundations/elevation-and-borders.md`, any `aesthetics/*` preset.

## Core rules
- **60-30-10**: 60% dominant neutral (page + large surfaces), 30% secondary (cards, panels, sidebars), 10% accent (CTAs, links, key data). Dribbble's color guide gives this exact ratio and says the accent should be the most vibrant color and reserved for CTAs.
- **One accent hue** per product. Add a second only for data viz or status.
- **No pure #000 / pure gray.** Tint neutrals 2–6% toward the brand hue (slate, zinc, stone). Pure black on pure white looks harsh and "unstyled".
- **Design in grayscale first**, then add the accent (spacing + hierarchy must work without color).
- **Use semantic tokens, never raw hex in components.** Components reference `bg-surface`, `text-muted`, `accent`; presets define the values.
- CTA must be the most saturated object on screen. If the page is blue + white, do not make the CTA the same blue as headings and icons.

## WCAG contrast minimums (check every text/background pair)
| Element | Minimum ratio |
|---|---|
| Body text, labels, placeholder text that carries meaning | 4.5:1 |
| Large text (≥24px, or ≥18.66px bold) | 3:1 |
| UI component boundaries (input borders, focus rings, icons that convey state) | 3:1 against adjacent color |
| Decorative dividers, card hairlines | no minimum (but keep visible: 1.1–1.5:1) |
Source: WCAG 2.2 SC 1.4.3 and 1.4.11. Never convey status by color alone (add icon/text).

Verified examples (computed WCAG ratios):
- `#0F172A` on `#FFFFFF` = 17.9:1 (headings) · `#475569` on white = 7.6:1 (body) · `#64748B` on white = 4.8:1 (min for muted text)
- `#94A3B8` on white = 2.6:1 → **fails**; only for disabled/decorative.
- `#A1A1AA` on `#0A0A0B` = 7.7:1 (dark muted text OK) · `#71717A` on `#0A0A0B` = 4.1:1 → fails for small text.

## Semantic token set (copy as-is)
~~~css
@import "tailwindcss";
@theme inline {
  --color-bg: var(--bg);              /* page */
  --color-surface: var(--surface);    /* cards, panels */
  --color-raised: var(--raised);      /* popovers, hovered rows */
  --color-border: var(--border);      /* hairlines */
  --color-border-strong: var(--border-strong); /* inputs: ≥3:1 */
  --color-fg: var(--fg);              /* headings, primary text */
  --color-muted: var(--muted);        /* secondary text, ≥4.5:1 */
  --color-accent: var(--accent);
  --color-accent-fg: var(--accent-fg);/* text on accent */
  --color-success: var(--success);  --color-warning: var(--warning);  --color-danger: var(--danger);
}
:root {
  --bg:#FFFFFF; --surface:#F8FAFC; --raised:#FFFFFF; --border:#E2E8F0; --border-strong:#94A3B8;
  --fg:#0F172A; --muted:#475569; --accent:#2563EB; --accent-fg:#FFFFFF;
  --success:#15803D; --warning:#B45309; --danger:#B91C1C;
}
.dark {
  --bg:#0B1220; --surface:#111A2E; --raised:#17233B; --border:#1E2B45; --border-strong:#64748B;
  --fg:#F1F5F9; --muted:#94A3B8; --accent:#60A5FA; --accent-fg:#0B1220;
  --success:#4ADE80; --warning:#FBBF24; --danger:#F87171;
}
~~~
Usage: `bg-bg text-fg`, `bg-surface border border-border`, `bg-accent text-accent-fg`, `text-muted`. (Tailwind v3: map the same names in `theme.extend.colors` as `"rgb(var(--x) / <alpha-value>)"`.)

## Light/dark surface ladders
- **Light**: page `bg` (white or off-white) → cards `surface` slightly *darker* or white with border → popovers `raised` white + shadow. Elevation = border + shadow.
- **Dark**: page darkest → each elevation step *lighter* (+4–6% lightness). Elevation = lighter fill + hairline border; shadows barely register.
- Dark text: off-white (`#F1F5F9` / `#FAFAFA`), never `#FFFFFF` at body size on `#000`.
- Dark accents: shift 1–2 steps lighter (`blue-600→blue-400`) and flip `accent-fg` to dark if contrast requires.
- Respect `prefers-color-scheme` on first load, persist user choice, set `<html class="dark">` before paint to avoid flash.

## Status colors
Success `#15803D` (5.0:1) · Warning `#B45309` (5.0:1) · Danger `#B91C1C` (6.5:1) on white. Use tinted backgrounds (`bg-red-50 text-red-800 border-red-200`) plus an icon.

## Do / Don't
| Do | Don't |
|---|---|
| Tint neutrals toward the brand hue | Use `#000` / `#808080` |
| One accent for all CTAs and links | Rainbow of equal-weight colors |
| Test muted text at 4.5:1 | Use `text-gray-400` on white for body |
| Gradients as subtle 2-stop, same-hue washes | Purple→pink gradient on every hero (see anti-patterns) |
| Define dark tokens at the same time as light | Invert colors with `filter: invert()` |
