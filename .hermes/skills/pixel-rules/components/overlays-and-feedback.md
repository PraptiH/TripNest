# Overlays and Feedback

Load when: modals, drawers, popovers, tooltips, toasts, skeletons, spinners, empty and error states, data-fetching states.
Pair with: `foundations/motion-and-polish.md`, `components/buttons-and-actions.md`.
Dribbble trends cite progress indicators and microinteractions as signals that the system received input; implement feedback for every action.

## Choosing the overlay
| Need | Use |
|---|---|
| Confirm destructive action / short task | Modal dialog |
| Complex secondary task, detail view, filters (mobile) | Side drawer / bottom sheet |
| Menu, small options, date picker | Popover / dropdown |
| Label for icon, shortcut hint | Tooltip (never essential info) |
| Result of an action, non-blocking | Toast |
| Persistent page-level status | Banner/alert |

## Modal
~~~html
<div class="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4 backdrop-blur-sm" role="presentation">
  <div role="dialog" aria-modal="true" aria-labelledby="dlg-title"
       class="w-full max-w-md rounded-2xl border border-border bg-raised p-6 shadow-xl">
    <h2 id="dlg-title" class="text-lg font-semibold">Delete project?</h2>
    <p class="mt-2 text-sm text-muted">"Atlas" and its 12 files will be permanently deleted.</p>
    <div class="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
      <button class="h-10 rounded-lg px-4 text-sm font-medium hover:bg-surface">Cancel</button>
      <button class="h-10 rounded-lg bg-danger px-4 text-sm font-medium text-white">Delete project</button>
    </div>
  </div>
</div>
~~~
- Widths: `max-w-sm` (confirm), `max-w-md`/`lg` (form), `max-w-2xl` (content). Padding `p-6`. Radius `rounded-2xl`.
- Required: focus trap, initial focus on first control or title, Esc closes, backdrop click closes (not for destructive/forms with data), return focus to trigger, body scroll lock, `inert` background.
- Title names the action; buttons use specific verbs ("Delete project"), never "OK/Yes".
- Animate: backdrop fade 200ms; panel `scale-95→100 + opacity` 200–250ms `ease-out`; exit 150ms.
- Mobile: render as bottom sheet (`rounded-t-2xl`, drag handle, `max-h-[85svh] overflow-y-auto`).

## Drawer
- `fixed inset-y-0 right-0 w-full max-w-md` (or `w-[420px]`), slide 300ms `ease-out`, sticky header + footer actions, scroll body. Same a11y as modal.

## Popover / dropdown / tooltip
- `rounded-xl border border-border bg-raised p-1 shadow-lg`, item `h-9 rounded-md px-3 text-sm hover:bg-surface`; arrow keys, type-ahead, Esc.
- Tooltip: `rounded-md bg-fg px-2 py-1 text-xs text-bg`, 400ms hover delay, shows on focus too. Keep ≤ 80 chars.
- Position with a library (Floating UI / Radix / Headless UI) for collision handling.

## Toasts
- Position bottom-right desktop, top/bottom-center mobile; `w-[360px] max-w-[calc(100vw-2rem)]`; stack ≤3.
- Auto-dismiss 4–6s (errors persist or 8s+), pause on hover, `role="status"` (`alert` for errors), include Undo for reversible actions, close button.
- Icon + title + optional one-line description. Don't use toasts for critical information.

## Data-fetching states
Every component that calls an API or fetches data renders all four states. A fetch with only a data branch is unfinished.
| State | When | Render |
|---|---|---|
| Loading | First request in flight (> 300ms) | Skeleton matching the final layout (see Loading) |
| Error | Request failed | Inline error with plain-language cause and Retry; keep user input |
| Empty | Request succeeded, zero items | Empty state with headline and primary action (see Empty and error states) |
| Data | Request succeeded with items | The content |

~~~tsx
if (isLoading) return <ListSkeleton rows={6} />;
if (error) return <InlineError message="Couldn't load invoices." onRetry={refetch} />;
if (!data?.length) return <EmptyState title="No invoices yet" action={<Button>Create invoice</Button>} />;
return <InvoiceList items={data} />;
~~~
- Check error before empty: a failed request is not an empty list.
- Refetch or pagination keeps the current data visible with a small inline indicator; don't swap back to the skeleton.
- Keep the container the same size across states to avoid layout shift.
- Filtered or searched to zero results uses the "No results" pattern, not the first-use empty state.

## Loading
| Situation | Pattern |
|---|---|
| < 300ms | Nothing (avoid flash) |
| Content blocks, lists, cards | **Skeleton** matching the final layout: `animate-pulse rounded-md bg-raised` |
| Button action | Spinner in button, disable repeat clicks |
| Long task (> 4s) | Determinate progress bar + message, allow cancel |
| Route transition | Top progress bar |
- Never block the whole page with a spinner when partial content can render. Use `aria-busy` on containers. Respect reduced motion (pulse is okay but keep subtle).

## Empty and error states
- **Empty**: illustration/icon (`size-12` muted) → headline ("No invoices yet") → one sentence of value → primary action → optional help link.
- **No results**: echo the query, suggest fixes, "Clear filters".
- **Error (inline)**: red-tinted alert with icon, plain-language cause, retry button; keep user input.
- **404/500 pages**: friendly headline, search or links to key pages, home button; log with an error ID.
- **Offline**: banner + queued actions.
- Voice: human, specific, blame the system not the user.

## Do / Don't
| Do | Don't |
|---|---|
| Specific action buttons ("Archive 3 files") | "Are you sure?" with Yes/No |
| Skeletons shaped like content | Centered spinner over blank page |
| Undo in toast for reversible actions | Confirm modal for every action |
| Trap focus + restore focus | Modal you can tab out of |
| Empty state with CTA | "No data" |
