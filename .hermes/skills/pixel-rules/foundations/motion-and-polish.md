# Motion and Polish

Load when: adding hover/focus states, transitions, scroll reveals, loading feedback.
Pair with: `components/buttons-and-actions.md`, `components/overlays-and-feedback.md`.

## Principles
- Motion explains cause and effect (it responded, it appeared from here). It is never decoration for its own sake.
- Dribbble's web trend article lists **microinteractions** (e.g. progress indicators on multi-step forms) as a top trend because they confirm the system received input.
- Animate only `transform` and `opacity` (GPU-cheap). Avoid animating `width`, `height`, `top`, `left`, `box-shadow` (use a pseudo-element with opacity instead).

## Duration scale
| Token | ms | Use |
|---|---|---|
| `--dur-instant` | 100 | Press/active, checkbox, color change |
| `--dur-fast` | 150 | Hover, focus ring, tooltip |
| `--dur-base` | 200–250 | Dropdowns, tabs, accordion, toasts |
| `--dur-slow` | 300–400 | Modals, drawers, page sections |
| `--dur-reveal` | 500–700 | Scroll reveals, hero entrance (once) |
Nothing interactive over 400ms. Exits are ~20% faster than entrances.

## Easing
~~~css
@theme {
  --ease-out: cubic-bezier(0, 0, 0.2, 1);        /* Tailwind ease-out: entrances, hovers */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);         /* exits */
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);   /* on-screen moves */
  --ease-expo-out: cubic-bezier(0.16, 1, 0.3, 1);/* custom: snappy, premium reveals */
}
~~~
Never use `linear` except for spinners/progress. Avoid bounce/elastic in product UI.

## Interaction recipes (Tailwind)
~~~html
<!-- Button: lift + press -->
<button class="transition duration-150 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.98]">
<!-- Card hover -->
<article class="transition duration-200 ease-out hover:-translate-y-1 hover:shadow-lg hover:border-border-strong">
<!-- Link underline grow -->
<a class="relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-200 hover:after:scale-x-100">
<!-- Arrow nudge inside CTA -->
<svg class="transition-transform duration-150 group-hover:translate-x-1">
~~~
- Hover movement ≤ 4px; scale hover ≤ 1.03; press scale 0.97–0.98.
- **Focus-visible** is mandatory and separate from hover: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent` (≥3:1 ring). Never `outline-none` without a replacement.
- Hover has no equivalent on touch: never hide essential info behind hover.
- Stagger lists 40–60ms per item, max 6 items (`style="animation-delay: calc(var(--i) * 50ms)"`).
- Scroll reveal: translate-y 12–24px + opacity 0→1, 500–600ms, once only, trigger at 15–20% visible. Content must be visible without JS.
- Page-level skeleton/loader must appear within 100ms of an action (see overlays-and-feedback).

## Reduced motion (required)
~~~css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}
~~~
Tailwind: `motion-safe:hover:-translate-y-1` / `motion-reduce:transition-none`. Keep opacity fades; remove parallax, auto-playing video loops, large translations.

## Polish checklist
- Every clickable element has hover, focus-visible, active, disabled states.
- `transition-colors` (not `transition-all`) unless several properties change.
- Smooth anchor scroll: `scroll-smooth` + `scroll-mt-20` on sections (navbar offset).
- Images/embeds reserve space (`aspect-*`) to avoid layout shift (CLS < 0.1).
- Selection color: `selection:bg-accent/20`. Cursor: `cursor-pointer` on custom clickables, `cursor-not-allowed` on disabled.
- Add `text-balance` to headings; align icons optically (`size-4`–`size-5` with text, `shrink-0`).

## Do / Don't
| Do | Don't |
|---|---|
| 150ms ease-out hover | 600ms hover with bounce |
| Animate once on first view | Re-trigger reveal on every scroll |
| Provide reduced-motion fallback | Auto-play parallax with no opt-out |
| Spinner on button + disable | Silent click with no feedback |
