# Tables and Data Display

Load when: data tables, lists, charts, KPIs, filters, pagination, code/data panels.
Pair with: `layouts/dashboards-and-apps.md`, `foundations/typography.md`.

## Table anatomy
~~~html
<div class="overflow-x-auto rounded-xl border border-border bg-surface">
  <table class="w-full min-w-[640px] text-left text-sm">
    <caption class="sr-only">Recent orders</caption>
    <thead class="sticky top-0 bg-raised text-xs uppercase tracking-wider text-muted">
      <tr><th scope="col" class="px-4 py-3 font-medium">Customer</th>
          <th scope="col" class="px-4 py-3 text-right font-medium">Amount</th></tr>
    </thead>
    <tbody class="divide-y divide-border">
      <tr class="transition-colors hover:bg-raised">
        <td class="px-4 py-3 font-medium text-fg">Acme Inc.</td>
        <td class="px-4 py-3 text-right tabular-nums text-fg">$1,240.00</td>
      </tr>
    </tbody>
  </table>
</div>
~~~

## Rules
- **Alignment**: text left, numbers right (`tabular-nums`), dates left, status center/left, actions right. Header alignment matches column.
- **Density**: comfortable `py-3` (48px rows), compact `py-2` (36–40px). Offer a toggle for data-heavy tools.
- **Header**: `text-xs uppercase tracking-wider text-muted` or `text-sm font-medium text-muted`; sticky for scrolling tables; sortable headers show a chevron and `aria-sort`.
- Row separators: hairline dividers OR zebra (`even:bg-surface`), not both. Hover highlight `hover:bg-raised`. Selected row `bg-accent/5` + checkbox.
- Primary column (name) bold `text-fg`; secondary columns `text-muted`. Truncate with `truncate max-w-[240px]` + title tooltip.
- Status as badge with dot/icon + text (`rounded-full px-2 py-0.5 text-xs`), never color only.
- Row actions: "⋯" menu (`size-8` hit area ≥ 44 on touch) or visible icon buttons; destructive in menu with confirm.
- Format: dates "Dec 12, 2026", currency with symbol and 2 decimals, large numbers with separators or compact (`1.2k`) + full value in tooltip.
- Toolbar above: search (left), filters/segmented (middle), export + primary action (right). Show active filters as removable chips and a count ("48 results").
- Pagination: page size 10/25/50, "1–25 of 482", prev/next ≥ 36px buttons; infinite scroll only for feeds. Preserve state in URL.
- Bulk actions: checkbox column; when ≥1 selected, show contextual bar ("3 selected · Delete · Export").

## Responsive
- <768px: either horizontal scroll with sticky first column (`sticky left-0 bg-surface`) or transform rows to stacked cards (label/value pairs). Hide low-priority columns with `hidden md:table-cell`.
- Never shrink font below 14px; don't wrap numbers.

## States
- Loading: 5–8 skeleton rows with the same column widths.
- Empty: specific message + action; filtered-empty has "Clear filters".
- Error: inline banner above the table with retry; keep previous data if available.
- Updating: thin top progress bar, not full overlay.

## Lists and key-value
- Description list: `grid grid-cols-[160px_1fr] gap-y-3 text-sm`, label `text-muted`, value `text-fg`.
- Activity feed: avatar/icon + sentence + relative time (`text-xs text-muted`), vertical line connector.
- Code/data blocks: `rounded-lg border border-border bg-bg p-4 font-mono text-sm overflow-x-auto` with copy button.

## Charts
- Pick: line (trend), bar (compare), stacked bar (parts), donut (≤4 parts), sparkline (inline trend). Avoid 3D, pie with >4 slices.
- ≤ 6 series. First series = accent; others from a colorblind-safe set (`#2563EB`, `#F59E0B`, `#10B981`, `#8B5CF6`, `#EF4444`) plus labels/patterns.
- Gridlines `stroke-border` 1px, axis text `text-xs text-muted` (≥4.5:1), tooltip `rounded-lg bg-raised shadow-lg p-3 text-xs`. Always start bars at zero.
- Provide a text/table alternative (`aria-label` summary or "View as table").

## Do / Don't
| Do | Don't |
|---|---|
| Right-align and tabularize numbers | Center numbers |
| Sticky header + horizontal scroll container | Overflowing page layout |
| Badges with text + icon | Red/green dots only |
| Explain empty results with an action | Blank table |
| 14px text, 40–48px rows | 11px text, 28px rows |
