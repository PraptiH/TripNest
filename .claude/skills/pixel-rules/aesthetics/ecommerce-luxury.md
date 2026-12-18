# Preset: E-commerce Luxury

**Use for**: fashion, beauty, jewelry, home, premium DTC, boutique shops.
**Dribbble signals**: the Ecommerce Website Design tag shows premium beauty, jewelry and fashion shops with warm neutral backgrounds, large product photography, serif display type, thin lines, and restrained gold/earth accents.
**Feel**: calm, expensive, image-led. Product is the hero; UI recedes. Dribbble also lists a "Designing an Ecommerce Store for the Second Purchase" article on its blog index (https://dribbble.com/stories); the returning-customer ideas below follow that theme.

## Palette
| Role | Hex | Contrast |
|---|---|---|
| bg (linen) | `#F6F3EE` | — |
| surface | `#FFFFFF` | cards, PDP panels |
| border | `#E4DED4` | decorative |
| fg (espresso) | `#14110F` | 17.0:1 |
| muted | `#6B645C` | 5.3:1 |
| accent (brass, text-safe) | `#7A5F2E` | 5.4:1 |
| accent decor (gold, lines/icons only) | `#A68A56` | 3.0:1 — **not for text** |
| CTA | `#14110F` bg + `#F6F3EE` text | 17.0:1 |
| Dark band | bg `#0E0D0C`, text `#F5F0E8` (17.1:1), gold `#D6B97B` (10.2:1) | — |
| sale / error | `#9F1D1D` | — |

## Tokens
~~~css
:root { --bg:#F6F3EE; --surface:#fff; --raised:#fff; --border:#E4DED4; --border-strong:#8A8176;
        --fg:#14110F; --muted:#6B645C; --accent:#7A5F2E; --accent-fg:#fff; --gold:#A68A56; }
~~~

## Type
- Headings: **Cormorant Garamond** 400–500 (or Playfair Display 400) at `text-5xl md:text-7xl leading-[1.05]`; body/UI: **Jost** or Inter 400/500.
- Small caps feel: nav, buttons, labels `text-xs uppercase tracking-[0.16em] font-medium`.
- Prices `tabular-nums text-base` in body font; compare-at price `line-through text-muted`.

## Shape and depth
- Radius 0–2px (`rounded-none` / `rounded-[2px]`) on buttons, inputs, images. Zero or whisper-light shadows (`shadow-[0_1px_2px_rgb(20_17_15/0.06)]`).
- Thin 1px hairlines, gold accent rule 1px × 48px under section titles.
- Product image ratio fixed (`aspect-[4/5]`), `object-cover`, 2-image hover swap (`opacity` 300ms).

## Signature moves
- Full-bleed hero image/video with left-aligned serif headline, one outlined or solid dark button, nav transparent→solid on scroll.
- Product grid: 2 columns mobile, 3–4 desktop, `gap-x-4 gap-y-10 md:gap-x-6`; card = image + name (`text-sm`) + price; quick-add appears on hover (and always visible on touch).
- PDP: sticky purchase panel on desktop (`lg:sticky lg:top-24`), gallery 7 cols / info 5 cols, size selector chips, shipping/returns accordion, reviews with specific details.
- Trust row: free shipping threshold, returns window, secure payment icons, real contact info in footer.
- Return-visit design: "Buy again", saved sizes, recently viewed, personalized shelves.
- Generous spacing `py-24 md:py-32`; section headlines centered, short.

## Buttons
~~~html
<a class="inline-flex h-12 items-center justify-center bg-[#14110F] px-8 text-xs font-medium uppercase tracking-[0.16em] text-[#F6F3EE] transition-colors duration-200 hover:bg-[#7A5F2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5F2E]">Add to bag</a>
~~~

## Do / Don't
| Do | Don't |
|---|---|
| Let photography dominate; consistent crops and lighting | Mix random product photo ratios |
| One brass/gold detail, used rarely | Gold gradients on everything |
| Show price, shipping, returns early | Hide costs until checkout |
| Larger tap targets for size/variant chips (≥44px) | Tiny swatches |
| Real reviews with names and specifics | "Amazing product!!!" filler |
## Product card snippet
~~~html
<a href="#" class="group block">
  <div class="aspect-[4/5] overflow-hidden bg-[#EAE4D9]"><img class="size-full object-cover transition duration-500 ease-out group-hover:scale-[1.03]" width="800" height="1000" alt="Rosewater serum, 30 ml" /></div>
  <div class="mt-3 flex items-baseline justify-between gap-4">
    <h3 class="text-sm text-fg">Rosewater Serum</h3><p class="text-sm tabular-nums text-fg">$68</p>
  </div>
  <p class="text-xs text-muted">30 ml</p>
</a>
~~~
