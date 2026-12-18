# Typography

Load when: setting fonts, heading sizes, body text, or fixing "flat / hard to read" pages.
Pair with: `foundations/color-systems.md`, `layouts/hero-sections.md`.

## Planning (Dribbble typography guide)
List every text role first (display, H1–H4, body, caption, label, code), then pick fonts that work at *those* sizes. Display faces are unreadable as body; text faces look dull at 72px. Decide tone first (formal/casual, playful/serious). Use Google Fonts (web-licensed) unless the brand supplies a license.

## Type scale (ratio ≈1.25, Tailwind defaults)
| Role | Size | Tailwind | Line-height | Tracking | Weight |
|---|---|---|---|---|---|
| Display / hero H1 | 48→72px | `text-5xl md:text-6xl lg:text-7xl` | 1.0–1.1 (`leading-[1.05]`) | -0.03em (`tracking-[-0.03em]`; Tailwind `tracking-tighter` = -0.05em is too tight for most sans fonts) | 600–700 |
| H2 section | 30→48px | `text-3xl md:text-5xl` | 1.15 (`leading-tight` = 1.25) | -0.02em (`tracking-tight` = -0.025em) | 600 |
| H3 card title | 20–24px | `text-xl md:text-2xl` | 1.3 | -0.01em | 600 |
| Body | 16–18px | `text-base md:text-lg` | 1.6 (`leading-relaxed` = 1.625) | 0 | 400 |
| Small / meta | 14px | `text-sm` | 1.5 | 0 | 400–500 |
| Caption | 12–13px | `text-xs` | 1.4 | +0.01em | 400–500 |
| Eyebrow / overline | 12–13px | `text-xs uppercase tracking-[0.08em]` | 1.2 | +0.06–0.1em | 600 |
| Buttons | 14–16px | `text-sm md:text-base font-medium` | 1 | 0 | 500–600 |

## Rules
- **Never body below 16px** on mobile (14px only for meta/table cells). Never below 12px anywhere.
- **Heading line-height 1.05–1.25; body 1.5–1.7.** Larger text → tighter leading.
- **Tracking**: tighten display sizes (negative), loosen small uppercase (positive). Never track lowercase body.
- **Measure**: 60–75 characters per line → `max-w-prose` (65ch) or `max-w-[68ch]`. Hero subhead `max-w-2xl`, never full width.
- **Hierarchy via 3 levers only**: size, weight, color (`text-fg` → `text-muted`). Max 3 weights per page (400/500/600; 700 for display only).
- **Two families max.** One family (e.g. Inter alone) is fine and common for SaaS. A third family is only for mono code.
- Combine fonts with matching x-height; either same skeleton (similar "O" shape) or clearly different (serif display + neutral sans body).
- `text-balance` on headings, `text-pretty` on paragraphs. Use `tabular-nums` for prices, tables, KPIs.
- Use fluid sizes sparingly: `text-[clamp(2.5rem,6vw,4.5rem)]` for hero only.

## Pairings (Google Fonts names; presets in `aesthetics/` use them)
| Style | Heading | Body | Mono | Notes |
|---|---|---|---|---|
| Clean SaaS | Inter (600) | Inter (400) | JetBrains Mono | Single family; Stripe-style simplicity |
| Clean SaaS alt | Plus Jakarta Sans (700) | Inter | — | Friendlier, geometric |
| Dark dev tool | Geist (600) or Space Grotesk | Inter | Geist Mono / JetBrains Mono | Mono for badges, code, eyebrow |
| Editorial | Fraunces or Instrument Serif | Inter or Source Serif 4 | — | Serif display, large size, tight leading |
| Bold startup | Bricolage Grotesque (800) or Space Grotesk (700) | DM Sans | — | Heavy weight, huge size |
| Luxury e-commerce | Cormorant Garamond or Playfair Display | Jost or Inter | — | Light serif, uppercase small tracking |
| Bento product | Manrope (700) or Sora | Inter | — | Rounded geometric |
These pairings are curated recommendations matching the visual styles seen under Dribbble's web design, SaaS, e-commerce and dark UI listings; they are not a ranked Dribbble statistic.

## Setup (Tailwind v4)
~~~css
@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Plus Jakarta Sans", var(--font-sans);
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}
~~~
Classes: `font-sans`, `font-display`, `font-mono`. Add `antialiased` to body.
Tailwind v3: put the same families in `theme.extend.fontFamily`.

## Loading fonts (Google Fonts only)
| Project | Load with |
|---|---|
| Next.js (App or Pages Router) | `next/font/google`: downloads at build, self-serves, no layout shift |
| Anything else: React + Vite, Vue, Svelte, Astro, plain HTML | Google Fonts CDN `<link>` in the document `<head>` |

Never: font files committed to the repo (`.woff2` in `public/`), hand-written `@font-face`, `@fontsource/*` packages, or CSS `@import` of the font URL (blocks rendering).

### Next.js
~~~tsx
// app/layout.tsx
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700"], display: "swap", variable: "--font-jakarta" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
~~~
~~~css
@theme inline {
  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
  --font-display: var(--font-jakarta), var(--font-sans);
}
~~~
Use `@theme inline` because the value references a variable set by `next/font`.

### Every other stack
~~~html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=Plus+Jakarta+Sans:wght@600;700&display=swap" rel="stylesheet">
~~~
- Put it first in `<head>` (`index.html` for Vite).
- Request only the weights you use: variable range `wght@400..700` or a list `wght@600;700`.
- Always `display=swap`.
- Family names in `@theme` match the Google Fonts names exactly (the Setup block above already does).

## Do / Don't
| Do | Don't |
|---|---|
| H1 ≥ 2.5× body size on desktop | H1 only 1.2× body |
| `text-muted` for subheads (≥4.5:1) | Gray-400 body text |
| Left-align paragraphs | Center paragraphs > 2 lines |
| Short headline: subject-verb-object ("Get more leads with automated email") | Clever abstract headline ("Reach new horizons") |
| `tabular-nums` for numbers | Proportional digits in tables/pricing |
