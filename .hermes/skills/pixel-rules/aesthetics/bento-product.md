# Preset: Bento Product

**Use for**: feature showcases, product overviews, AI/SaaS landing "capabilities" sections, app marketing, portfolios.
**Dribbble signals**: the Bento Grid tags (e.g. "Bento Grid", "Bento Grid UI", ~1.9k shots on the main tag) show modular rounded tiles of mixed size, each with one idea, animated micro-visuals, dark and light variants, used for homepages and dashboards.
**Feel**: modular, tidy, playful-premium. One idea per tile. Pair with `layouts/landing-page-flow.md`.

## Palette (light default, dark variant)
| Role | Light | Dark |
|---|---|---|
| bg | `#F4F4F5` (zinc-100) | `#09090B` |
| tile | `#FFFFFF` | `#111113` |
| tile-tint A | `#EEF2FF` | `#14172B` |
| tile-tint B | `#ECFDF5` | `#0F2019` |
| tile-tint C | `#FFF7ED` | `#241709` |
| border | `#E4E4E7` | `#27272A` |
| fg | `#18181B` (17.7:1) | `#FAFAFA` |
| muted | `#52525B` (7.0:1 on bg) | `#A1A1AA` (6.9:1 on #18181B) |
| accent | `#4F46E5` (white on it 6.3:1) | `#818CF8` |
Feature tile (inverted, max 1 per grid): bg `#18181B`, text `#FAFAFA`. Tints must be very light; icons/illustrations carry the color.

## Grid recipes (Tailwind)
~~~html
<!-- 4-col bento, 3 rows (desktop); collapses to 1 col, then 2 -->
<div class="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[240px]">
  <div class="rounded-3xl bg-white p-6 lg:col-span-2 lg:row-span-2">Hero tile</div>
  <div class="rounded-3xl bg-white p-6">Small</div>
  <div class="rounded-3xl bg-white p-6">Small</div>
  <div class="rounded-3xl bg-white p-6 lg:col-span-2">Wide</div>
  <div class="rounded-3xl bg-zinc-900 p-6 text-white">Inverted</div>
</div>
~~~
- Use 4 columns (marketing) or 6 columns (dense). Tile spans: 1×1, 2×1, 1×2, 2×2. Total 5–7 tiles; fill the grid with no holes (check by summing spans: 4×3=12 cells).
- Gap `gap-4` (mobile/desktop `gap-4 lg:gap-5`). Outer radius `rounded-3xl` (24px); inner media `rounded-2xl` if tile padding 8px, otherwise 24 − padding.
- Tile padding `p-6 md:p-8` for text tiles; media tiles `p-0 overflow-hidden`.

## Tile anatomy
1. Micro-visual (illustration, mini UI, chart, animation) – top or bleeding off an edge.
2. Title `text-lg font-semibold` (≤5 words).
3. One line `text-sm text-muted` (≤90 characters).
No more than 1 CTA per tile; usually none (the whole tile links or the section CTA is below).

## Style details
- Depth: `border border-border shadow-sm`; hover `hover:-translate-y-1 hover:shadow-lg` 200ms.
- Subtle inner gradients `bg-gradient-to-br from-white to-zinc-50`; dark: add 1px top highlight.
- Animated tile ideas: typing text, toggles flipping, counter, sparkline drawing, logo orbit. Pause off-screen, honor reduced motion.
- Font: Manrope 700 headings, Inter 400 body; numbers in `text-5xl font-bold tabular-nums` for stat tiles.

## Do / Don't
| Do | Don't |
|---|---|
| One idea per tile, visual first | Paragraphs of text in tiles |
| Vary sizes, keep radius/gap constant | Random radii per tile |
| Hero tile 2×2 for the headline feature | 10 equal tiles ("just cards") |
| Stack to 1 column on mobile with fixed visual heights | Squeeze 4 columns on phones |
| Ensure tile contrast 4.5:1 on tint backgrounds | Light-gray text on pastel tiles |
## Tile snippet
~~~html
<div class="relative overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-sm transition duration-200 ease-out hover:-translate-y-1 hover:shadow-lg md:p-8">
  <div class="mb-6 h-32 rounded-2xl bg-gradient-to-br from-indigo-50 to-white ring-1 ring-inset ring-border"><!-- mini UI / chart --></div>
  <h3 class="text-lg font-semibold text-fg">Automations that run themselves</h3>
  <p class="mt-1 text-sm text-muted">Trigger actions from any event, no code.</p>
</div>
~~~

## When not to use
Long-form explanations, legal/pricing detail, or content that must be compared row by row (use tables).
