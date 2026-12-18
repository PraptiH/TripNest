# Preset: Editorial Minimal

**Use for**: portfolios, studios, publications, blogs, case studies, agencies, thoughtful brands.
**Dribbble signals**: Dribbble's trends article calls out minimalism (limited palette, only necessary elements, large white space, the TED site as example); portfolio/agency shots favor huge serif or grotesk type, warm paper backgrounds, thin rules.
**Feel**: confident, quiet, typographic. Type does the work; imagery is large and sparse.

## Palette
| Role | Hex | Contrast |
|---|---|---|
| bg (paper) | `#FAF7F2` | — |
| surface | `#F2EEE6` | — |
| border / rule | `#E6E0D6` (decorative); strong `#1A1A1A` at 1px | — |
| fg (ink) | `#1A1A1A` | 16.3:1 |
| muted | `#5C5750` | 6.7:1 |
| accent (rust) | `#B4361E` | 5.6:1 text; white on it 6.0:1 |
Alt accent: deep green `#1F4D3A` or ink-blue `#1E3A8A`. Use accent only for links, one highlight word, and the CTA. Alt dark: bg `#121110`, fg `#F5F0E8`.

## Tokens
~~~css
:root { --bg:#FAF7F2; --surface:#F2EEE6; --raised:#FFFFFF; --border:#E6E0D6; --border-strong:#1A1A1A;
        --fg:#1A1A1A; --muted:#5C5750; --accent:#B4361E; --accent-fg:#FFFFFF; }
~~~

## Type
- Display: **Fraunces** (opsz 144, weight 400–500) or **Instrument Serif**; body: **Inter** or **Source Serif 4** for long reads.
- H1 `font-display text-6xl md:text-8xl leading-[0.95] tracking-[-0.03em]` (regular weight, not bold). Italic for one emphasized word.
- Body `text-lg leading-8 max-w-[65ch]`; captions `text-sm text-muted`; section numbers `font-mono text-xs` ("01 — Work").
- Optional: drop cap on articles (`first-letter:float-left first-letter:text-7xl first-letter:pr-3`).

## Shape and depth
- Radius 0–4px (`rounded-none` / `rounded-sm`); images rectangular, full-bleed or 12-col asymmetric.
- No shadows. Depth via 1px rules (`border-t border-fg/80`), whitespace, and scale contrast.
- Layout: 12-column grid, asymmetry (text spans 5 cols, image 7), generous `py-32` between sections, outer margins `px-6 md:px-12`.

## Signature moves
- Oversized headline top-left, metadata row (year, role, location) in small caps below.
- Project index as a list: title (`text-4xl`) + discipline + year, hover reveals image or shifts text 8px.
- Image captions and credit lines; pull quotes in display serif `text-3xl` with hanging punctuation.
- Link style: `underline underline-offset-4 decoration-1 hover:decoration-accent`.
- Buttons: text links with arrow (`Read case study →`) or 1px outlined rectangles, not filled pills.

## Do / Don't
| Do | Don't |
|---|---|
| Let one big headline carry the hero | Add gradient blobs and icons |
| Max 2 fonts, 3 sizes dominating | 5 sizes of similar value |
| Warm off-white + ink + one accent | Pure white + pure black + neon |
| Real photography, cropped boldly | Generic stock "teamwork" photos |
| Left-aligned, ragged-right text | Centered paragraphs |
## Starter snippets
~~~html
<section class="mx-auto max-w-7xl px-6 pt-32 pb-24 md:px-12">
  <p class="font-mono text-xs uppercase tracking-[0.12em] text-muted">Independent design studio · Dhaka</p>
  <h1 class="mt-6 max-w-5xl font-display text-6xl leading-[0.95] tracking-[-0.03em] text-fg md:text-8xl">
    We design calm interfaces for <em class="text-accent">complicated</em> things.
  </h1>
  <div class="mt-12 grid gap-8 border-t border-fg/80 pt-6 md:grid-cols-12">
    <p class="text-lg leading-8 text-muted md:col-span-5 md:col-start-8">Short statement of what you do and who for.</p>
  </div>
</section>
~~~

## Project index row
`<a class="group flex items-baseline justify-between border-t border-border py-6 transition-colors hover:text-accent"><span class="font-display text-4xl">Project name</span><span class="text-sm text-muted">Web · 2026</span></a>`

## When not to use
Dense dashboards, price-comparison shops, or products that need many visible controls. Use `clean-saas` instead.
