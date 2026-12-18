# Pricing and Conversion

Load when: building pricing pages/sections, checkout-adjacent flows, signup CTAs.
Pair with: `components/cards-and-containers.md`, `components/forms-and-inputs.md`, `layouts/landing-page-flow.md`.
Dribbble context: the Pricing Page tag (~2.5k shots) is dominated by 3-tier card rows, a highlighted middle plan, monthly/annual toggle, and feature check lists.

## Tier cards
- **3 tiers** (4 max, incl. Enterprise/"Contact us"). Names by audience (Starter, Pro, Team), not adjectives.
- Grid: `grid gap-6 md:grid-cols-3 items-stretch max-w-5xl mx-auto`; mobile stacks, recommended plan first or visibly marked.
- Card: `flex flex-col rounded-2xl border border-border bg-surface p-6 md:p-8`.
- Contents top→bottom: plan name (`text-lg font-semibold`) · one-line audience · price (`text-5xl font-semibold tabular-nums` + `text-sm text-muted` "/month") · billing note · full-width CTA · divider · feature list (`space-y-3 text-sm`, check icon `size-4 text-accent`) · "Everything in Pro, plus:" pattern.
- CTA at the *top* of the feature list so it's seen without scrolling; use `mt-auto` only if all cards share equal-height footers.

## Recommended plan highlight
- Choose exactly **one**. Treatment: accent border `border-2 border-accent` or inverted fill `bg-fg text-bg`, "Most popular" badge (`absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-fg`), solid primary button while others use outline.
- Optionally scale `md:scale-105` or add extra padding; don't also add glow + gradient + shadow.

## Billing toggle
~~~html
<div role="group" aria-label="Billing period" class="inline-flex rounded-full border border-border bg-surface p-1 text-sm font-medium">
  <button aria-pressed="true" class="rounded-full bg-fg px-4 py-1.5 text-bg">Monthly</button>
  <button aria-pressed="false" class="rounded-full px-4 py-1.5 text-muted">Yearly <span class="ml-1 text-xs text-success">Save 20%</span></button>
</div>
~~~
- Default to the plan you want chosen (usually annual if discounted), animate price change (fade/translate 150ms), show monthly equivalent plus total billed.
- Show the saving as a number ("Save 20%" / "2 months free").

## Comparison table (below cards)
- Collapsible "Compare all features"; sticky header row with plan names; ✓ / — icons with `sr-only` text ("Included"/"Not included"); group rows by category; highlight recommended column with `bg-accent/5`.

## Trust and friction reducers
- Under CTA: "No credit card required · Cancel anytime · 14-day free trial".
- Money-back guarantee, security/payment icons, SOC2/GDPR badges only if true.
- Customer logos or a testimonial near pricing (same viewport as CTAs).
- Transparent pricing: show real prices; hidden pricing reads as a red flag. Use "Contact sales" only for enterprise.
- FAQ under pricing: billing, refunds, switching plans, taxes, seats.
- Social proof numbers with dates/sources.

## Conversion mechanics
- CTA labels: "Start free trial", "Get started", "Talk to sales" — outcome-oriented ("Start my free trial" outperformed generic wording in Dribbble's cited stat; verify with your own A/B tests).
- Forms: ask only what's needed (email first). Multi-step for long flows, with a progress indicator.
- Primary CTA ≥ 44px tall; secondary as ghost/text.
- Sticky mobile CTA bar after hero scroll: `fixed bottom-0 inset-x-0 border-t bg-bg/90 p-3 backdrop-blur md:hidden`.
- Page speed: 2→5s load time raises bounce rate from 9% to 38% (Dribbble conversion guide); lazy-load below-fold media.
- Final CTA repeats offer; exit-intent popups optional, never on mobile.

## Do / Don't
| Do | Don't |
|---|---|
| One highlighted plan | Highlight everything |
| Same feature order across tiers | Reordered rows per plan |
| Show price + billing cycle together | "From $9*" with asterisk fine print |
| ≤ 8 bullets per tier, differences emphasized | 25-bullet lists |
| Real "Contact sales" for custom plans | Fake urgency timers, fake "only 2 left" |
## Starter: tier card
~~~html
<div class="relative flex flex-col rounded-2xl border-2 border-accent bg-surface p-8 shadow-lg">
  <span class="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-fg">Most popular</span>
  <h3 class="text-lg font-semibold">Pro</h3>
  <p class="mt-1 text-sm text-muted">For growing teams</p>
  <p class="mt-6"><span class="text-5xl font-semibold tabular-nums">$29</span><span class="text-sm text-muted"> /user/month</span></p>
  <a class="mt-6 h-11 rounded-lg bg-accent text-center font-medium leading-[2.75rem] text-accent-fg">Start free trial</a>
  <ul class="mt-8 space-y-3 text-sm"><li class="flex gap-3"><svg class="size-4 shrink-0 text-accent"/>Unlimited projects</li></ul>
</div>
~~~
