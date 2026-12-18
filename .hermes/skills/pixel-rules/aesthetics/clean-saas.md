# Preset: Clean SaaS

**Use for**: B2B/B2C software marketing sites, product homepages, pricing, docs landing. Trust, clarity, "just works".
**Dribbble signals**: landing-page and SaaS shots dominated by white/near-white canvases, one saturated blue/indigo accent, product screenshot in a bordered frame, logo bar, generous whitespace (see Landing Page and Pricing Page tags).
**Feel**: calm, precise, light. Pair with `layouts/hero-sections.md` (split or centered+screenshot).

## Palette (light primary, dark optional via `color-systems.md`)
| Role | Hex | Tailwind ref | Contrast |
|---|---|---|---|
| bg | `#FFFFFF` | white | — |
| surface | `#F8FAFC` | slate-50 | — |
| border | `#E2E8F0` | slate-200 | decorative |
| border-strong (inputs) | `#94A3B8` | slate-400 | 3:1+ on white |
| fg | `#0F172A` | slate-900 | 17.9:1 |
| muted | `#475569` | slate-600 | 7.6:1 |
| accent | `#2563EB` | blue-600 | white on it 5.2:1 |
| accent-hover | `#1D4ED8` | blue-700 | — |
| accent-soft (tags, highlights) | `#EFF6FF` | blue-50 | text `#1D4ED8` |
Gradient (optional, hero wash only): `radial-gradient(60% 50% at 50% 0%, #DBEAFE 0%, #FFFFFF 70%)` — same hue, low saturation.

## Tokens
~~~css
:root { --bg:#fff; --surface:#F8FAFC; --raised:#fff; --border:#E2E8F0; --border-strong:#94A3B8;
        --fg:#0F172A; --muted:#475569; --accent:#2563EB; --accent-fg:#fff; }
~~~

## Type
Inter 600/400 (single family) — or Plus Jakarta Sans 700 headings + Inter body. H1 `text-5xl md:text-6xl font-semibold tracking-tight text-balance`, subhead `text-lg md:text-xl text-muted max-w-2xl`. Mono (JetBrains Mono) only for code/badges.

## Shape and depth
- Radius: buttons/inputs `rounded-lg` (8px), cards `rounded-xl` (12px), screenshot frame `rounded-2xl` (16px).
- Depth: `border border-border shadow-sm`; hover `shadow-md`. Screenshot frame: `ring-1 ring-slate-900/5 shadow-xl` with 8px padding "device" border.

## Signature moves
- Centered eyebrow pill (`rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-blue-700`) → H1 → subhead → 2 CTAs → screenshot below, cropped by section edge or fading with `mask-image: linear-gradient(black 60%, transparent)`.
- Logo bar in `grayscale opacity-60`, 5–6 logos, directly below the hero.
- Feature rows alternate image left/right; each has icon chip (`size-10 rounded-lg bg-accent-soft text-accent`), H3, 2-line copy, "Learn more →".
- Stats strip: 3–4 numbers `text-4xl font-semibold tabular-nums` + muted label.
- Final CTA band on `bg-fg text-white` or `bg-accent` with one button inverted.

## Hero skeleton
~~~html
<section class="relative overflow-hidden bg-[radial-gradient(60%_50%_at_50%_0%,#DBEAFE,#fff_70%)] pt-24 pb-16 md:pt-32 md:pb-24">
  <div class="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
    <span class="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">New · Automations 2.0</span>
    <h1 class="mx-auto mt-6 max-w-3xl text-5xl font-semibold tracking-tight text-slate-900 text-balance md:text-6xl">Get more leads with automated email marketing</h1>
    <p class="mx-auto mt-5 max-w-2xl text-lg text-slate-600">Build, send and measure campaigns in one place. No code required.</p>
    <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
      <a class="h-12 rounded-lg bg-blue-600 px-6 text-base font-medium leading-[3rem] text-white hover:bg-blue-700">Start free trial</a>
      <a class="h-12 rounded-lg border border-slate-300 px-6 text-base font-medium leading-[3rem] text-slate-900 hover:bg-slate-50">Book a demo</a>
    </div>
  </div>
</section>
~~~

## Do / Don't
| Do | Don't |
|---|---|
| One blue accent, reused | Blue + purple + teal gradients |
| Real product UI in a frame | Abstract blobs or stock handshake photos |
| Outcome-led CTA ("Start free trial") | "Submit", "Learn more" as primary |
| Section padding `py-24` | Dense stacked sections |
