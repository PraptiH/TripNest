# Landing Page Flow

Load when: planning the section order of a marketing/product/landing page.
Pair with: `layouts/hero-sections.md`, `layouts/pricing-and-conversion.md`, `aesthetics/*`.

## Principles (from Dribbble's landing-page and conversion guides)
- **One page, one goal, one primary CTA**, repeated down the page. Landing pages commonly use the "long sales letter" structure with CTAs sprinkled throughout; test both long and short.
- Match the headline to the traffic source (ad, email, social) so the visitor feels they landed where they expected.
- Trust before persuasion: put proof near the CTA. Show price if you have one.
- Make copy scannable: headings, bullets, short paragraphs, bold keywords.
- Remove information that doesn't help the decision (cognitive load). Clarity beats cleverness.
- A/B test one change at a time: headline, CTA copy/color/position, form length, page length.

## Default section sequence (SaaS/product)
| # | Section | Purpose | Content |
|---|---|---|---|
| 1 | Header | orient | logo, 4–5 links, CTA |
| 2 | Hero | promise | H1, subhead, CTA, visual |
| 3 | Logo bar / proof strip | quick trust | 5–6 customer logos or "4.8★ from 2,000 reviews" |
| 4 | Problem → solution | relevance | 2–3 pain points the user recognizes |
| 5 | Feature showcase | how | 3–6 features, alternating rows or bento; each = benefit headline + visual |
| 6 | How it works | reduce fear | 3 numbered steps |
| 7 | Social proof | credibility | 2–3 testimonials with name, role, photo, specific result; case-study stats |
| 8 | Pricing / offer | decision | see `pricing-and-conversion.md` |
| 9 | FAQ | objections | 5–8 questions, accordion |
| 10 | Final CTA band | close | repeat the offer + one button |
| 11 | Footer | reassure | contact info, legal |
Short page (ads): Hero → proof → 3 benefits → testimonial → CTA form → footer-minimal.
E-commerce home: Hero → category tiles → bestsellers → brand story → reviews → newsletter.
Portfolio: Intro → selected work (3–6) → about → contact.

## Section blueprint
~~~html
<section class="py-16 md:py-24 lg:py-32 scroll-mt-20" id="features">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <header class="mx-auto mb-12 max-w-2xl text-center md:mb-16">
      <p class="text-sm font-medium text-accent">Features</p>
      <h2 class="mt-3 text-3xl font-semibold tracking-tight text-balance md:text-5xl">Everything your team needs, nothing it doesn't</h2>
      <p class="mt-4 text-lg text-muted">One sentence that supports the headline.</p>
    </header>
    <!-- content grid -->
  </div>
</section>
~~~

## Feature showcase patterns
- **Alternating rows**: text 5 cols / visual 7 cols, flip each row; max 4 rows.
- **3-up cards**: icon, 3–6 word title, 1–2 line description; good for secondary features.
- **Tabbed showcase**: tabs left, large product visual right; auto-advance off.
- **Bento**: see `aesthetics/bento-product.md`.
- Each feature = benefit ("Send invoices in one click") not capability ("Invoice module").

## Social proof rules
- Specific > generic: "Saved 10 hours a week" + name, title, real headshot.
- Place a testimonial or logo bar within the same viewport as a CTA.
- Numbers: `text-4xl font-semibold tabular-nums` with a source or date.
- Never invent logos, reviews or metrics in production; mark placeholders clearly (`[placeholder]`).

## Do / Don't
| Do | Don't |
|---|---|
| Repeat the same CTA label 3–4 times | A different CTA each section |
| Alternate visual rhythm (text-heavy, visual-heavy) | 8 identical 3-card sections |
| FAQ before the final CTA | Burying pricing/contact info |
| Keep section headlines ≤ 10 words | Wall-of-text sections |
| Anchor links + `scroll-mt-20` | Anchor jumps hidden under sticky navbar |
