# Spacing and Grid

Load when: laying out any page, fixing "cramped" or "floaty" UI, choosing container widths.
Pair with: `layouts/landing-page-flow.md`, `components/cards-and-containers.md`.

## Spatial system
- **Base unit 4px; layout steps on 8px.** Tailwind: `1`=4px, `2`=8px, `3`=12px, `4`=16px, `6`=24px, `8`=32px, `12`=48px, `16`=64px, `24`=96px, `32`=128px.
- Allowed spacing values: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. No 5, 7, 10, 15, 18px.
- **Proximity**: gap *inside* a group < gap *between* groups (at least 2×). Related label+input: `gap-1.5`–`gap-2`; fields: `gap-4`–`gap-6`; sections: `gap-16`+.
- Whitespace around a CTA raises its prominence (Dribbble conversion guide). Give primary CTAs ≥ 32px clear space.
- Prefer `gap-*` / `space-y-*` on the parent over margins on children.

## Padding cheatsheet
| Element | Padding |
|---|---|
| Button (md) | `h-10 px-4` (40px) · lg `h-12 px-6` (48px) |
| Input | `h-10 px-3` (sm) · `h-11 px-4` (default, 44px) |
| Card | `p-5 md:p-6` (20–24px); feature/bento card `p-6 md:p-8` |
| Modal | `p-6` |
| Table cell | `px-4 py-3` (dense `py-2`) |
| Navbar height | `h-16` (64px); mobile `h-14` |
| Page gutter | `px-4 sm:px-6 lg:px-8` |

## Containers
| Use | Class | Max width |
|---|---|---|
| Marketing page | `mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8` | 1280px |
| Content-focused | `max-w-5xl` / `max-w-6xl` | 1024 / 1152px |
| Forms, auth | `max-w-md` | 448px |
| Article / prose | `max-w-prose` | 65ch |
| Hero text block | `max-w-3xl` (headline) · `max-w-2xl` (subhead) | 768 / 672px |
| App shell content | `max-w-screen-2xl` or fluid with `px-6` | — |

## Section rhythm (marketing pages)
- Vertical padding per section: `py-16 md:py-24 lg:py-32` (64/96/128). Hero: `pt-24 md:pt-32 pb-16 md:pb-24` (clear fixed navbar).
- Section header block: eyebrow → H2 → subhead, gap `mb-3`, `mb-4`, then `mb-12 md:mb-16` before content.
- Keep rhythm consistent: pick one section padding and use it everywhere; vary only hero and CTA band.
- Alternate section backgrounds sparingly (`bg-bg` / `bg-surface`) or separate with `border-t border-border`; don't add both color change and divider plus shadow.

## Breakpoints (Tailwind defaults, mobile-first)
`sm 640` · `md 768` · `lg 1024` · `xl 1280` · `2xl 1536`. Write base styles for 375px first; add `md:` and `lg:` overrides. Test at 375, 768, 1280, 1536.

## Grid patterns
~~~html
<!-- Feature cards: 1 → 2 → 3 columns -->
<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">…</div>
<!-- Split hero: text | visual -->
<div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">…</div>
<!-- 12-col with sidebar -->
<div class="grid gap-8 lg:grid-cols-[260px_1fr]">…</div>
<!-- Auto-fit cards, min 280px -->
<div class="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">…</div>
~~~
- Gap: `gap-4` mobile, `gap-6` desktop for cards; `gap-8`–`gap-12` for text columns.
- Stack on mobile (`grid-cols-1`). Reorder with `order-first lg:order-none` if the visual must come first.
- Equal-height cards: grid items stretch by default; use `flex flex-col` + `mt-auto` for bottom-aligned CTAs.
- Media: `aspect-video`, `aspect-[4/3]`, `aspect-square`; always `object-cover` and set width/height to prevent layout shift.
- Alignment: pick left-aligned (default, best for scanning; F-pattern) or centered (short hero/CTA blocks only; Z-pattern). Never mix within a block.

## Do / Don't
| Do | Don't |
|---|---|
| `py-24` between sections on desktop | `py-8` everywhere ("cramped") |
| One container width per page | Different `max-w-*` for each section |
| Padding ≥ 16px from viewport edge on mobile | Content touching screen edge |
| Same card padding across a grid | Mixed `p-4`/`p-7` cards |
