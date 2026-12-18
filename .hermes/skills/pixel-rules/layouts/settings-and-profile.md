# Settings and Profile

Load when: building account or workspace settings, profile editing, security, notifications, billing, team management, or public profile pages.
Pair with: `layouts/dashboards-and-apps.md`, `components/forms-and-inputs.md`, `components/tables-and-data.md`.
Dribbble context: Untitled UI settings pages (sidebar, horizontal-tab and vertical-tab variants; "My details" is the most-liked result), ProDeel admin security/password/team/table patterns, Stratis UI user profile cards, and mobile settings with avatar change and segmented controls.

## Navigation
| Sections | Pattern |
|---|---|
| 6 or fewer | Horizontal tabs under the page title (`border-b border-border`, active tab `border-b-2 border-accent text-fg`) |
| More than 6, or grouped (Account / Workspace) | Vertical nav `w-56` left of content, group labels `text-xs uppercase text-muted` |
| Mobile | Settings home is a list of sections, each opens its own page with a back button; or horizontally scrollable tabs |

- Every section has its own URL (`/settings/billing`) so it can be linked and refreshed.
- Settings live inside the app shell, not in a modal.

## Section layout
- Two-column rows: label and one-line description left, controls right.
- Grid `grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]`; rows separated by `divide-y divide-border`; content `max-w-4xl`.

~~~html
<div class="grid gap-6 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
  <div>
    <h2 class="text-sm font-medium">Email</h2>
    <p class="text-sm text-muted">Used for sign-in and receipts.</p>
  </div>
  <input type="email" autocomplete="email" class="h-10 w-full max-w-md rounded-md border border-border bg-bg px-3" />
</div>
~~~

## Saving
| Control | Behavior |
|---|---|
| Text fields, selects in a form | Explicit Save/Cancel per section; Save disabled until something changes; sticky footer bar when there are unsaved changes; warn before leaving with unsaved changes |
| Switch | Applies immediately, optimistic, toast "Saved" with Undo; revert and show an error on failure |
| Destructive or billing change | Confirm dialog with a specific verb ("Delete workspace") |

- Don't mix autosave and Save buttons in one section.

## States
- Loading: skeleton rows matching the section layout (`animate-pulse rounded bg-raised`); keep the nav visible.
- Error: inline card with "Try again"; keep any loaded sections visible.
- Read-only: members without permission see values as plain text with a one-line "Ask an admin to change this".
- Empty: lists (sessions, invoices, invites) get a one-sentence empty state, not a bare table header.

## Profile
- Avatar `size-16 rounded-full` with Upload and Remove; crop to square; state accepted types and max size.
- Name field. Email change requires verification of the new address; show a pending state.
- Username with live availability check. Bio with a character counter.
- Language and timezone selects, defaulted from the browser.

## Security
- Change password: current + new, with the rules checklist.
- 2FA status with Enable/Disable (setup flow in `layouts/auth-and-onboarding.md`).
- Active sessions table: device, location, last active, "This device" badge, Sign out, "Sign out all other sessions".
- Connected accounts (SSO providers) with Connect/Disconnect.

## Notifications
- Matrix table: events (rows) by channels (Email, Push, In-app), a switch in each cell.
- Group events by area. One master "Pause all" switch. State the digest frequency.
- Each switch has an `aria-label` naming event and channel.

## Billing and team
- Billing: current plan card (plan, price, renewal date, Change plan), usage meters with limits, payment method with last 4 digits, invoices table with Download. Plan comparison: `layouts/pricing-and-conversion.md`.
- Team: members table (avatar, name, email, role select, last active, remove). Invite by email with a role. Pending invites with Resend and Revoke.
- The owner cannot remove themselves without transferring ownership.

## Danger zone
- Last section on the page, isolated: `rounded-xl border border-danger/40` card.
- Each action explains the consequence in one sentence.
- Offer "Export data" before delete.
- Delete confirmation requires typing the workspace name or email. Never one click.

## Public profile page
- Header: optional cover, avatar overlapping it, name, handle, bio, location and links.
- Stats row with `tabular-nums`.
- Primary action: Follow or Message for visitors; "Edit profile" only for the owner.
- Tabs for the user's content. Empty state when there is none (see `components/overlays-and-feedback.md`).
- Data fetches render loading, empty, error and data states.

## Do / Don't
| Do | Don't |
|---|---|
| Label plus help text on every setting | Bare inputs |
| A URL per settings section | One giant scrolling form |
| Switches that apply immediately | A switch that needs a Save button |
| Danger zone last and isolated | Delete button next to Save |
| Warn on leaving with unsaved changes | Silently discard edits |
| Verify a new email before switching it | Change the sign-in email instantly |
| Confirm destructive actions with a specific verb | A generic "OK" button |
| Show "This device" in the sessions list | An unlabeled list of sessions |
