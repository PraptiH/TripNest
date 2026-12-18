# Forms and Inputs

Load when: signup, login, checkout, contact, settings, search, filters.
Pair with: `components/buttons-and-actions.md`, `components/overlays-and-feedback.md`.

## Principles
- Ask only for what you need; every extra field lowers conversion (Dribbble landing-page guide). Newsletter: email only. Break long flows into steps with a progress indicator (3 small steps beat 1 giant page).
- Use smart defaults, autofill (`autocomplete` attributes), and the right mobile keyboard (`inputmode="numeric"`, `type="email"`, `type="tel"`).
- Single column. Labels above inputs. Placeholders are examples, not labels.

## Field anatomy
~~~html
<div class="space-y-1.5">
  <label for="email" class="text-sm font-medium text-fg">Work email</label>
  <input id="email" type="email" autocomplete="email" required aria-describedby="email-hint email-err"
    class="h-11 w-full rounded-lg border border-border-strong bg-bg px-3 text-base text-fg placeholder:text-muted/70
           transition-colors duration-150 hover:border-fg/40
           focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent/40
           aria-[invalid=true]:border-danger disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-60" />
  <p id="email-hint" class="text-xs text-muted">We'll only use this for your invoice.</p>
  <p id="email-err" class="hidden text-xs font-medium text-danger" role="alert">Enter a valid email like name@company.com</p>
</div>
~~~
- Height `h-11` (44px) mobile/default, `h-10` on dense desktop. Font ≥ 16px on mobile to prevent iOS zoom.
- Border ≥3:1 vs background (e.g. `#94A3B8` on white). Radius matches buttons.
- Label `text-sm font-medium`, helper `text-xs text-muted`, spacing label→input `1.5` (6px), field→field `space-y-5`.
- Mark optional fields "(optional)" instead of asterisking everything required.

## States
| State | Treatment |
|---|---|
| Default | border-strong, bg-bg |
| Hover | border darkens |
| Focus-visible | accent border + 2px soft ring (`ring-2 ring-accent/40`); never remove |
| Filled | normal text color |
| Error | `border-danger` + icon + message under field + `aria-invalid="true"` |
| Success | subtle check icon (don't color whole field green) |
| Disabled | `bg-surface opacity-60 cursor-not-allowed` |
| Loading (async validation) | right-aligned spinner `size-4` |
Error copy: say what to fix and how ("Password needs 8+ characters"), never "Invalid input".

## Validation
- Validate on blur (first time) then on input; never on first keystroke. Summarize errors at top for long forms (`role="alert"` + focus management) and link to fields.
- Keep entered data on error. Disable submit only while submitting, not for invalid state (let users click and see errors).
- Show password toggle; allow paste; password rules visible before typing.

## Control specs
| Control | Spec |
|---|---|
| Checkbox/radio | visible box `size-5` (20px) in a ≥44px clickable label row; checked `bg-accent` + white check |
| Switch | `h-6 w-11` track, `size-5` thumb, label on the left; `role="switch"` |
| Select | native `<select>` styled like input; custom listbox only with full keyboard support |
| Textarea | `min-h-28 resize-y`; counter if limited |
| Search | leading icon, `type="search"`, clear button, `⌘K` hint; results appear ≤300ms (debounce) |
| File upload | dashed `border-2 border-dashed rounded-xl p-8` dropzone + button fallback + progress + remove |
| OTP | 6 separate `inputmode="numeric" size-12` boxes, paste-aware, autofocus next |
| Slider/date | use accessible libraries; show current value |

## Layout
- Grid for related pairs only (first/last name `sm:grid-cols-2 gap-4`). Primary button full width on mobile, aligned right/left consistently on desktop, below last field with `mt-6`.
- Social/SSO buttons first on auth forms, then "or" divider.
- Place a reassurance line under CTA ("No spam. Unsubscribe anytime.").
- Form container: `max-w-md` (login) or `max-w-xl` (long forms); card `p-6 md:p-8`.

## Do / Don't
| Do | Don't |
|---|---|
| Visible labels, 44px height | Placeholder-only labels |
| Inline, specific error text with icon | Red border only |
| Correct input types + autocomplete | `type="text"` for everything |
| Keep form short | 14 fields on a landing page |
| Sticky submit on long mobile forms | Hidden submit below keyboard |
