# Cards and Containers

Load when: building feature cards, product cards, testimonials, stat tiles, panels, accordions.
Pair with: `foundations/elevation-and-borders.md`, `foundations/spacing-and-grid.md`.

## Base card
~~~html
<article class="group flex flex-col gap-4 rounded-xl border border-border bg-surface p-6 shadow-sm transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md">
  <div class="grid size-10 place-items-center rounded-lg bg-accent/10 text-accent"><svg class="size-5" aria-hidden="true"/></div>
  <h3 class="text-lg font-semibold tracking-tight text-fg">Benefit headline</h3>
  <p class="text-sm leading-6 text-muted">One or two lines explaining the benefit. Max ~90 characters per line of value.</p>
  <a href="#" class="mt-auto inline-flex items-center gap-1 text-sm font-medium text-accent">Learn more <span aria-hidden="true">→</span></a>
</article>
~~~
Rules: padding `p-5 md:p-6` (same across grid) · radius from preset (12px default) · one hover behavior · CTA aligned to bottom (`mt-auto`) · whole-card click via stretched link (`after:absolute after:inset-0` on the main link) while keeping one tab stop.

## Card types
| Type | Anatomy | Notes |
|---|---|---|
| Feature | icon chip → title → description → link | 3-up grid, 1–2 line copy |
| Product (shop) | image `aspect-[4/5]` → name → price → rating/badge → quick add | Image radius = card radius − padding; price `tabular-nums`; sale badge `bg-danger text-white text-xs` |
| Testimonial | quote `text-base` → avatar `size-10 rounded-full` + name + role (+ company logo) | Include specific result; quote marks decorative only (`aria-hidden`) |
| Stat / KPI | label → big number → delta | `text-3xl font-semibold tabular-nums` |
| Pricing | see `layouts/pricing-and-conversion.md` | — |
| Blog / content | cover `aspect-video` → category chip → title (2 lines, `line-clamp-2`) → excerpt → meta | Meta `text-xs text-muted` |
| Media / project | full-bleed image, title overlay on gradient scrim | Scrim ≥ 4.5:1 for text |
| Interactive / selectable | radio-card: border + checked ring | `has-[:checked]:border-accent has-[:checked]:bg-accent/5` |

## Containers and panels
- **Surface hierarchy**: page `bg-bg` → panel `bg-surface` → inset field/well `bg-bg` or `bg-raised`. Max 3 nesting levels.
- **Section panel**: `rounded-2xl border border-border bg-surface p-6 md:p-8` with header row (title + action).
- **Inset well** (code, image caption): `rounded-lg bg-bg border border-border p-4`.
- **Accordion/FAQ**: `divide-y divide-border`, trigger row `py-4 text-base font-medium` + chevron rotate-180, panel `pb-4 text-muted`; use `<details>` or `aria-expanded`; animate height via grid trick `grid-rows-[0fr]→[1fr]`.
- **Tabs**: underline tabs (`border-b-2 border-accent` active) or segmented; arrow-key navigation, `role="tablist"`.
- **Alert/banner**: `rounded-lg border px-4 py-3 text-sm` with icon; color tint + text ≥4.5:1.
- **Badge/chip**: `rounded-full px-2.5 py-0.5 text-xs font-medium` tinted bg + darker text.

## Content limits
- Titles ≤ 6 words (cards), ≤ 2 lines. Descriptions ≤ 2–3 lines (`line-clamp-3`). Avoid 4+ buttons per card.
- Use one image ratio per grid. Use skeletons while loading (`animate-pulse`).

## Do / Don't
| Do | Don't |
|---|---|
| Equal padding + radius across a set | Mixed card heights/paddings |
| One interactive affordance per card | Card with 3 links and a button |
| Hover = subtle lift or border change | Hover scale 1.1 + rotation |
| Describe benefits in titles | "Feature 1/2/3" or lorem |
| Border OR shadow as primary depth | Border + big shadow + gradient |
## Starter: product card (shop)
~~~html
<article class="group relative">
  <div class="aspect-[4/5] overflow-hidden rounded-xl bg-surface"><img class="size-full object-cover transition duration-300 group-hover:scale-[1.03]" width="640" height="800" alt="" /></div>
  <h3 class="mt-3 text-sm font-medium"><a href="#" class="after:absolute after:inset-0">Linen overshirt</a></h3>
  <p class="text-sm tabular-nums text-muted">$89</p>
</article>
~~~

## Starter: testimonial
~~~html
<figure class="rounded-xl border border-border bg-surface p-6">
  <blockquote class="text-base leading-7 text-fg">"We cut reporting time from ten hours a week to two."</blockquote>
  <figcaption class="mt-4 flex items-center gap-3"><img class="size-10 rounded-full" width="40" height="40" alt="" /><div class="text-sm"><p class="font-medium">Name Surname</p><p class="text-muted">Head of Ops, Company</p></div></figcaption>
</figure>
~~~
