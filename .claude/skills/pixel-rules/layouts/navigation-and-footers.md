# Navigation and Footers

Load when: building headers, mobile menus, mega-menus, or footers.
Pair with: `components/buttons-and-actions.md`, `foundations/spacing-and-grid.md`.

## Header (marketing)
| Spec | Value |
|---|---|
| Height | `h-16` (64px) desktop, `h-14` mobile |
| Layout | logo left · links center or left · actions right (secondary link + primary CTA) |
| Links | 4–6 max, `text-sm font-medium text-muted hover:text-fg`, gap `gap-6`–`gap-8` |
| Position | `sticky top-0 z-40` with `bg-bg/80 backdrop-blur border-b border-border` |
| Scroll behavior | Transparent over hero → solid with `shadow-xs` after 8px scroll; don't hide on scroll-down unless the page is very long |
~~~html
<header class="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur supports-[not(backdrop-filter)]:bg-bg">
  <nav class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main">
    <a href="/" class="font-semibold">Brand</a>
    <ul class="hidden items-center gap-8 md:flex">
      <li><a class="text-sm font-medium text-muted hover:text-fg" href="#">Product</a></li>
    </ul>
    <div class="flex items-center gap-3">
      <a class="hidden text-sm font-medium md:inline" href="#">Log in</a>
      <a class="h-9 rounded-lg bg-accent px-4 text-sm font-medium leading-9 text-accent-fg" href="#">Get started</a>
      <button class="md:hidden size-11 grid place-items-center" aria-label="Open menu" aria-expanded="false">☰</button>
    </div>
  </nav>
</header>
~~~
- Active link: `text-fg` + 2px underline or `bg-surface rounded-md` pill. Current page also gets `aria-current="page"`.
- Only one filled button in the header. Login = text link.
- Landing pages built for one conversion: logo + single CTA, no nav (Dribbble landing-page guidance).

## Mobile menu
- Trigger: ≥44×44px hamburger, `aria-expanded`, `aria-controls`.
- Pattern: full-height drawer or full-screen sheet; slide from right 300ms `ease-out`, backdrop `bg-black/40`. Lock body scroll, trap focus, close on Esc and link click.
- Stack links at `text-lg py-3` (≥48px rows), primary CTA pinned at bottom (`sticky bottom-0 p-4 border-t`).
- Accordion for sub-menus (chevron rotates 180°), not hover.
- For app UIs, prefer a bottom tab bar (3–5 items, 56–64px) instead of a drawer.

## Mega-menu / dropdown
- Open on click (hover-intent as enhancement, 150ms delay); keyboard: Enter/Space toggles, Esc closes, arrows move.
- Panel: `rounded-xl border border-border bg-raised shadow-lg p-4`, width `w-[min(90vw,720px)]`, 2–3 columns of icon + title + one-line description; footer strip for "See all".
- Group with small `text-xs uppercase tracking-wider text-muted` headings. ≤ 7 items per group.

## Footer
Structure (desktop 12-col → mobile stacked/accordion):
1. Brand block (logo, 1-line description, social icons ≥44px hit area) — 4 cols
2. 3–4 link columns (Product, Resources, Company, Legal) — 2 cols each, headings `text-sm font-semibold`, links `text-sm text-muted hover:text-fg` `space-y-3`
3. Optional newsletter (single email field + button)
4. Bottom bar `border-t border-border py-6 text-xs text-muted`: © year, Privacy, Terms, status link, language/theme switch.
- Add real contact info (email/address/phone) for trust (Dribbble: hidden info is a red flag).
- Spacing: `pt-16 pb-8`; background `bg-surface` or inverted dark.
- Pre-footer CTA band ("Ready to start?") with one button is the last conversion chance.

## Do / Don't
| Do | Don't |
|---|---|
| 5 top-level links | 10 links + two dropdowns |
| `focus-visible` rings on all links | Remove outlines |
| Skip link: `sr-only focus:not-sr-only` "Skip to content" | Keyboard users tab through 20 links first |
| Same nav across pages | Different nav per page |
| Footer legal links present | Orphan footer with just © |
