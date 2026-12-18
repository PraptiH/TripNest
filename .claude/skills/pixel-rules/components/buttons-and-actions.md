# Buttons and Actions

Load when: any clickable control: buttons, links, icon buttons, button groups, toggles.
Pair with: `foundations/motion-and-polish.md`, `foundations/color-systems.md`.

## Hierarchy (one primary per view/section)
| Variant | Use | Classes (semantic tokens) |
|---|---|---|
| Primary | The one main action | `bg-accent text-accent-fg hover:brightness-110 active:brightness-95` |
| Secondary | Alternative action | `bg-surface text-fg border border-border-strong hover:bg-raised` |
| Ghost / tertiary | Low-emphasis, toolbars | `text-fg hover:bg-raised` |
| Link | Inline navigation | `text-accent underline underline-offset-4 hover:no-underline` |
| Destructive | Delete/remove | `bg-danger text-white` (solid only inside a confirm dialog), otherwise outline red |
Dribbble conversion guidance: secondary CTA should "ghost" (outline/transparent) beside a solid, vibrant primary.

## Sizes
| Size | Height | Padding | Text | Icon |
|---|---|---|---|---|
| sm | `h-8` (32px) | `px-3` | `text-sm` | `size-4` |
| md | `h-10` (40px) | `px-4` | `text-sm` | `size-4` |
| lg | `h-12` (48px) | `px-6` | `text-base` | `size-5` |
| icon | `size-10` (min `size-11` on touch) | — | — | `size-5` |
Minimum touch target: 44×44px on mobile (24×24 is the WCAG 2.2 AA floor). Make small visual icons larger via padding or a pseudo-element.

## Base class (copy)
~~~html
<button class="inline-flex h-10 select-none items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-accent px-4 text-sm font-medium text-accent-fg
  transition duration-150 ease-out hover:brightness-110 active:scale-[0.98]
  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
  disabled:pointer-events-none disabled:opacity-50 aria-busy:cursor-wait">
  Start free trial
  <svg class="size-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true">…</svg>
</button>
~~~

## All states (required)
| State | Treatment |
|---|---|
| Default | Resting colors |
| Hover | Slight lightening/darkening (`brightness-110` or one token step), cursor pointer; ≤2px lift optional |
| Focus-visible | 2px outline, 2px offset, ≥3:1 vs. surroundings; never remove |
| Active/pressed | `scale-[0.98]` or darker step |
| Disabled | `opacity-50` + `cursor-not-allowed` + real `disabled` attr (or `aria-disabled` with explanation) |
| Loading | Replace/prepend spinner (`size-4 animate-spin`), keep width fixed, `aria-busy="true"`, ignore extra clicks |
| Success (optional) | Check icon for 1.5s then reset |

## Copy
- Verb + outcome: "Start free trial", "Download the guide", "Get my quote". Completes "I want to…". Avoid "Submit", "Click here", "OK".
- 1–3 words in nav/toolbars; up to 5 for hero CTAs. Sentence case, no ALL CAPS (except luxury preset).
- Pair with microcopy beneath: "No credit card required".

## Patterns
- **Button group**: primary right (dialogs, forms), cancel left as ghost; on mobile stack full-width with primary on top.
- **Icon-only**: always `aria-label` + tooltip; use `size-10` hit area.
- **Split/menus**: chevron `size-4` separated by 1px divider; menu items ≥36px.
- **Segmented control / toggle**: `role="group"` with `aria-pressed` per option; selected = filled surface.
- **Floating action** (mobile only): `fixed bottom-4 right-4 size-14 rounded-full shadow-lg`.
- **Link vs button**: navigation → `<a>`, action → `<button>`. Don't use div with onClick.
- Sticky mobile CTA: `fixed inset-x-0 bottom-0 p-3 bg-bg/90 backdrop-blur border-t`.

## Do / Don't
| Do | Don't |
|---|---|
| One filled primary per section | Three equally filled buttons |
| Keep label on one line `whitespace-nowrap` | Wrapping button labels |
| Real `disabled` with visible reason | Grey button, no explanation |
| ≥44px tap targets on mobile | 28px icon buttons side by side |
| Hover/focus/active/disabled all styled | Only hover |
| Gradient-border or glow only for hero CTA | Glowing buttons everywhere |
