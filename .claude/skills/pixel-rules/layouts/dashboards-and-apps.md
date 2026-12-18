# Dashboards and App Shells

Load when: building admin panels, SaaS app UIs, analytics dashboards, CRMs.
Pair with: `components/tables-and-data.md`, `components/cards-and-containers.md`, `aesthetics/dark-dev-tool.md` or `aesthetics/clean-saas.md`.
Dribbble context: the "Dashboard" tag has 186k+ shots, mostly sidebar + KPI cards + charts + tables, in both light and dark.

## Shell
| Region | Spec |
|---|---|
| Sidebar | `w-64` (256px) expanded, `w-16` collapsed (icons + tooltips); `bg-surface border-r border-border`; sticky full height |
| Topbar | `h-14`–`h-16`; breadcrumbs/title left; search (⌘K), notifications, avatar menu right; `border-b border-border` |
| Content | `flex-1 overflow-y-auto p-4 md:p-6 lg:p-8`; max width `max-w-screen-2xl` or fluid |
| Mobile | sidebar → drawer; optional bottom tabs for ≤5 core routes |
~~~html
<div class="grid min-h-svh lg:grid-cols-[256px_1fr]">
  <aside class="sticky top-0 hidden h-svh flex-col border-r border-border bg-surface lg:flex">…</aside>
  <div class="flex min-w-0 flex-col">
    <header class="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border bg-bg/80 px-4 backdrop-blur">…</header>
    <main class="p-4 md:p-6 lg:p-8">…</main>
  </div>
</div>
~~~
(Use `min-w-0` on grid/flex children so tables and charts can shrink.)

## Sidebar items
- Item `h-9 rounded-md px-3 gap-3 text-sm font-medium`; icon `size-4`–`size-5` stroke 1.5–2px.
- States: default `text-muted`; hover `bg-raised text-fg`; active `bg-accent/10 text-accent` (or `bg-raised text-fg` + 2px left bar); focus ring visible.
- Group headings `px-3 text-xs uppercase tracking-wider text-muted`. Max ~7 primary items per group; put settings/help at the bottom with user menu.

## KPI cards
- Grid: `grid gap-4 sm:grid-cols-2 xl:grid-cols-4`.
- Card: `rounded-xl border border-border bg-surface p-5`. Label `text-sm text-muted`, value `text-3xl font-semibold tabular-nums tracking-tight`, delta chip (`text-xs font-medium` green ▲ / red ▼ with icon, not color alone) and optional 40px-high sparkline.
- Show comparison period ("vs last 30 days"). Max 4–6 KPIs above the fold.

## Content layout
- Row 1: KPIs. Row 2: main chart (`lg:col-span-2`) + secondary panel (activity/top items). Row 3: data table.
- Page header: title `text-2xl font-semibold`, description `text-sm text-muted`, actions right (primary button + secondary), filters row beneath (date range, segmented controls).
- Dense data: base text `text-sm` (14px), row height 40–48px, tabular numerals, right-align numbers.
- Charts: ≤ 6 series, accent + neutrals; direct labels over legends; 1.5–2px lines; gridlines `border-border`; tooltips `shadow-lg`; colorblind-safe palette plus patterns/labels.

## Empty, loading, error
- **Empty** (first use): icon/illustration in `size-12` muted chip, headline ("No projects yet"), one sentence on value, **primary action** ("Create project"), optional secondary link to docs/import. Not just "No data".
- **Empty (filtered)**: "No results for 'x'" + "Clear filters" button.
- **Loading**: skeletons matching final layout (`animate-pulse rounded bg-raised`); keep sidebar/topbar visible; never full-page spinner.
- **Error**: inline card with plain message, cause if known, "Try again", and support link. Keep partial data visible.

## App UX rules
- Primary action once per view, top-right. Destructive actions confirm via modal naming the item.
- Persist filters/sort in URL. Optimistic updates with undo toasts.
- Keyboard: `⌘K` command palette, `/` focus search, `Esc` closes overlays; show shortcuts in tooltips.
- Responsive: tables → horizontal scroll with sticky first column or card list below 768px.
- Dark mode first-class: lighten surfaces for elevation, don't just invert.

## Do / Don't
| Do | Don't |
|---|---|
| Group related KPIs, consistent card heights | 12 unrelated metric cards |
| `tabular-nums`, right-aligned figures | Ragged number columns |
| Skeletons shaped like content | Blank screen then pop-in |
| Specific empty states with an action | "No data found" |
| Sidebar width fixed, content scrolls | Whole page scroll with sidebar jumping |
