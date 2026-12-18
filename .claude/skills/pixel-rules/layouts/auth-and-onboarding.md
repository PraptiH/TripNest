# Auth and Onboarding

Load when: building sign-in, sign-up, password reset, email verification, 2FA, magic link, or first-run onboarding.
Pair with: `components/forms-and-inputs.md`, `components/buttons-and-actions.md`, `components/overlays-and-feedback.md`.
Dribbble context: the `login-page` tag has ~6.2k shots and `sign_up_page` ~1.9k, mostly split-screen layouts with login and sign-up designed as a pair; the `onboarding` tag has 26k+ shots, from short wizards to skippable checklists.

## Page layouts
| Layout | When | Spec |
|---|---|---|
| Split screen | Web apps, B2B SaaS (most common on Dribbble) | `grid min-h-svh lg:grid-cols-2`; form column centered `w-full max-w-sm mx-auto px-6`; visual column `hidden lg:block bg-surface`: product screenshot, one testimonial, or brand image; never lorem |
| Centered card | Simple products, dev tools | `grid min-h-svh place-items-center bg-surface`; card `w-full max-w-sm rounded-xl border border-border bg-bg p-8 shadow-sm` |
| Full-screen steps | Onboarding wizard | One question per screen, `max-w-md`, progress at top |

- Logo top-left links home. No main navigation, no footer links except Terms and Privacy.
- One switch link only ("Don't have an account? Sign up").

~~~html
<main class="grid min-h-svh lg:grid-cols-2">
  <section class="mx-auto flex w-full max-w-sm flex-col justify-center gap-4 px-6">
    <h1 class="text-2xl font-semibold tracking-tight">Log in to Acme</h1>
    <p class="text-sm text-muted">Welcome back. Enter your details.</p>
    <input type="email" autocomplete="email" class="h-11 rounded-md border border-border bg-bg px-3" />
    <input type="password" autocomplete="current-password" class="h-11 rounded-md border border-border bg-bg px-3" />
    <button class="h-11 w-full rounded-md bg-accent font-medium">Log in</button>
    <button class="h-11 w-full rounded-md border border-border">Continue with Google</button>
    <p class="text-sm text-muted">Don't have an account? <a href="/signup" class="text-accent underline underline-offset-4">Sign up</a></p>
  </section>
  <aside class="hidden bg-surface lg:block">…</aside>
</main>
~~~

## Sign in
- Fields: email and password only. Label row: "Password" left, "Forgot password?" link right.
- Show/hide password toggle: icon button with `aria-label` and `aria-pressed`.
- SSO buttons (Google, GitHub, Apple; provider logos as SVG): full width, outline style, same order everywhere. Divider "or" between SSO and the email form.
- Primary button full width, `h-11`.
- `autocomplete`: `email` (or `username`), `current-password`. Use `type="email"`. Never block paste.
- Errors: one generic message, "Email or password is incorrect". Don't reveal which field failed or whether the account exists. Keep the email filled, focus the alert. When locked or rate-limited, say when they can retry.
- Optional: passkey button (`autocomplete="username webauthn"` on the email field), magic link ("Email me a sign-in link").

## Sign up
- Ask for the minimum: email and password (or SSO). Name, company and role go to onboarding.
- Show password rules before typing. Live checklist under the field (icon + text, not color only). No "confirm password" field, use show/hide instead.
- Terms line under the button with links. Marketing opt-in unchecked by default and separate.
- After submit: "Check your email" screen showing the address, optional "Open Gmail / Outlook" buttons, Resend with a 30-60s cooldown countdown, "Wrong email? Change it".
- Verification code: 6 digits, one field or 6 boxes, `inputmode="numeric" autocomplete="one-time-code"`. Paste fills all boxes, auto-submit when complete, clear the error and offer resend on failure.

## Form behavior
- Validate on blur and on submit, not on every keystroke. Error text sits under the field in `text-sm text-danger` with an icon from the icon pack.
- Disable the submit button only while the request is in flight, with a spinner and the label kept ("Logging in").
- Autofocus the first field. Enter submits. Tab order: email, password, show/hide, submit, SSO.
- Keep error and success banners in an `aria-live="polite"` region.

## Password reset
1. Request screen: one email field.
2. Same confirmation whether or not the account exists: "If an account exists for {email}, we sent a reset link."
3. State link expiry (for example 30 minutes).
4. New-password screen with the same rules checklist and `autocomplete="new-password"`.
5. On success sign the user in, or go to sign in with a success message.
6. Expired link shows a clear "Request a new link" action.

## Two-factor setup
- QR code plus the manual key with a Copy button.
- Verify with a 6-digit code before enabling.
- Then show backup codes with Copy and Download, and an "I saved these" confirm.
- Sign-in 2FA step offers "Use a backup code".

## First-run onboarding
Principles from Dribbble's "User Onboarding 101": keep the flow short, show core value early, preview real content, prime users before permission requests, show progress, let users skip, end with a clear CTA.

| Pattern | Use when | Rules |
|---|---|---|
| Setup wizard | Product needs info before it's useful (workspace name, use case) | 2-5 steps, one question per step, "Step 2 of 4" or dots, Back + Continue, Skip where optional, save answers per step |
| Checklist | App is usable at once; deeper setup helps | 3-6 tasks in a dismissible card or sidebar panel, progress bar, each task deep-links to the action, tasks that don't apply can be skipped; never block on inviting teammates |
| Sample data / templates | Empty app on first visit | Start from a template or demo data, clearly labeled, one click to clear |

- Show core value in the first minute: land in the product, not a tour.
- Ask permissions (notifications, location) only in context, with a one-line reason first.
- Product tours: 3 tooltips at most, always dismissible.
- End with one CTA ("Create your first project"). Personalize copy with the wizard answers.
- Empty states pair with guided setup; see `components/overlays-and-feedback.md`.

## Do / Don't
| Do | Don't |
|---|---|
| One primary action per screen | Two equal-weight buttons |
| Generic auth errors | "No account with this email" |
| SSO buttons in the same position on every screen | Mixing SSO above on one page and below on another |
| Progress on multi-step flows | Unknown length |
| Let users skip optional steps | A forced 8-step tour |
| Keep the typed email after an error | Clear the whole form |
| Live password-rules checklist before typing | Rules revealed only after a failed submit |
| Cooldown countdown on Resend | Unlimited resend clicks |
