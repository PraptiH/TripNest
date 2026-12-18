# Hero Sections

Load when: building the above-the-fold area of a landing/home page.
Pair with: `foundations/typography.md`, `aesthetics/*` (pick the preset), `components/buttons-and-actions.md`.

## Job of the hero (Dribbble conversion guide)
Within ~5 seconds a visitor must know **what it is, who it's for, and what to do next**. Use a subject-verb-object headline ("Get more leads with automated email marketing"), not an abstract one. 5-second test: show it to a stranger, hide it, ask what you offer.
Hierarchy order (the "1-2-3 punch"): H1 largest/darkest → subhead smaller/lighter → CTA the most saturated element.

## Required parts
| Part | Spec |
|---|---|
| Eyebrow (optional) | `text-xs font-medium` pill or mono label, ≤4 words |
| H1 | 5–12 words, `text-5xl md:text-6xl lg:text-7xl`, `tracking-tight text-balance`, max 2–3 lines |
| Subhead | 1–2 sentences, `text-lg md:text-xl text-muted max-w-2xl` |
| Primary CTA | Outcome verb ("Start free trial", "Get my plan"), `h-12 px-6` |
| Secondary CTA | Ghost/outline ("Book a demo", "See how it works"), never same weight as primary |
| Trust hint | One line under CTAs: "No credit card · 14-day trial" or rating + logos |
| Visual anchor | Product UI, product photo, or one illustration — never abstract stock |

## Patterns
1. **Centered + product screenshot** (SaaS): text centered `max-w-3xl`, CTAs row, screenshot below in bordered frame, fades into next section. Best for software.
2. **Split 50/50** (`grid lg:grid-cols-2 gap-12 items-center`): left text (left-aligned), right visual. Best when the visual explains the product. On mobile: text first, visual below.
3. **Full-bleed image/video** (e-commerce, hospitality): overlay `bg-gradient-to-r from-black/60 to-transparent` for text contrast ≥4.5:1, text left, one CTA.
4. **Typographic** (editorial/portfolio): giant type, no image, metadata row.
5. **Interactive/demo** (dev tools): terminal or live widget as the anchor; copyable command.
6. **Bento hero**: headline left, 2–3 mini tiles right showing key features (see `aesthetics/bento-product.md`).

## Spacing and sizing
- Top: `pt-24 md:pt-32` under a fixed navbar (navbar 64px). Bottom: `pb-16 md:pb-24`. Don't force `min-h-screen`; use `min-h-[calc(100svh-4rem)]` only for image heroes, and ensure the next section hints below the fold.
- Headline→subhead `mt-5`, subhead→CTAs `mt-8`, CTAs→trust `mt-6`.
- Gaze cue: if a person image is used, they should look toward the headline/CTA.

## CTA rules
- Exactly one primary CTA. Secondary uses ghost/outline or text link.
- Mobile: stack, full-width `w-full sm:w-auto`, ≥48px tall.
- CTA must contrast with the page: if the page is blue/white, don't make the CTA the same blue as headings; use a distinct accent, or white-on-dark inversion.
- Remove main navigation links on ad-driven landing pages (keep logo + one CTA).

## Background treatments (pick one)
- Subtle same-hue radial wash: `bg-[radial-gradient(60%_50%_at_50%_0%,#DBEAFE,transparent_70%)]`
- Dot/grid pattern masked: `[mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]`
- Dark: single accent glow behind the visual (`blur-3xl opacity-30`).
- Photo with overlay. Avoid: 3-color mesh gradients, floating 3D blobs, particles.

## Do / Don't
| Do | Don't |
|---|---|
| "Automate invoicing in 5 minutes" | "Reimagine the future of work" |
| Real UI screenshot (crop it, add 8px frame) | Mockup of nothing / lorem dashboard |
| One CTA + one quiet secondary | Three equal buttons |
| H1 ≥ 3× body size | H1 same weight as body |
| Hero image with width/height + priority load | Unsized 4MB hero PNG (CLS/LCP) |

## Checklist
- H1 ≥ 4.5:1 contrast (3:1 if ≥24px bold), CTA visible without scroll at 375×667 and 1440×900.
- `<h1>` appears once. Hero image has meaningful `alt` or `alt=""` if decorative.
- LCP image preloaded (`fetchpriority="high"`), no autoplay audio, video muted + `playsinline` + poster.
## Starter: split hero
~~~html
<section class="pt-24 pb-16 md:pt-32 md:pb-24">
  <div class="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
    <div>
      <h1 class="text-5xl font-semibold tracking-tight text-balance md:text-6xl">Ship invoices in five minutes</h1>
      <p class="mt-5 max-w-xl text-lg text-muted">Create, send and reconcile in one workspace.</p>
      <div class="mt-8 flex flex-col gap-3 sm:flex-row"><a class="h-12 rounded-lg bg-accent px-6 text-center font-medium leading-[3rem] text-accent-fg">Start free trial</a><a class="h-12 rounded-lg border border-border-strong px-6 text-center font-medium leading-[3rem]">See a demo</a></div>
      <p class="mt-4 text-sm text-muted">No credit card · Cancel anytime</p>
    </div>
    <img class="rounded-2xl border border-border shadow-xl" width="1280" height="960" fetchpriority="high" alt="Invoice dashboard" />
  </div>
</section>
~~~
