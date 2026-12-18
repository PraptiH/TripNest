# Internationalization

Load when: multilingual sites, RTL languages (Arabic, Hebrew, Persian, Urdu), locale-aware dates/numbers/currency, any UI that will be translated.
Pair with: `foundations/typography.md`, `foundations/spacing-and-grid.md`, `components/forms-and-inputs.md`.
Dribbble context: the `rtl` and `arabic-web` tags, and the Sweatcoin Arabic case study (Kristina Volchek), show that RTL is more than flipped text: header controls, back arrows and sliders mirror, photos and illustrations do not, and Arabic font choice is limited so proven families win.

## Document setup
- `<html lang="ar" dir="rtl">`, set on the server from the active locale.
- `dir="auto"` on user-generated text (comments, names).
- `lang` on any inline foreign-language span.
- Never infer text direction from CSS alone.

## Logical properties (RTL-safe layout)
| Use | Not |
|---|---|
| `ms-* me-*` | `ml-* mr-*` |
| `ps-* pe-*` | `pl-* pr-*` |
| `start-* end-*` | `left-* right-*` |
| `text-start text-end` | `text-left text-right` |
| `border-s border-e` | `border-l border-r` |
| `rounded-s-* rounded-e-*` | `rounded-l-* rounded-r-*` |
| `float-start` | `float-left` |

- Flex and grid already follow `dir`: don't reverse with `flex-row-reverse`.
- Use `rtl:` / `ltr:` variants only for exceptions.

## Mirroring
| Mirror in RTL | Don't mirror |
|---|---|
| Back/forward arrows, chevrons, breadcrumb separators | Photos and illustrations (mirror only if they show direction or order) |
| Progress direction, sliders, carousels, timelines | Logos |
| List bullets and indent, sidebar side | Media play/pause/skip controls, clocks |
| Drawer slide direction, header controls | Checkmarks, numbers, code, phone numbers |

- A chart's time axis is a product decision: choose one and state it.

~~~tsx
<ChevronRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
~~~

## Mixed-direction text
- Wrap LTR runs (URLs, emails, code, product names, phone numbers) in `<bdi>` or `dir="ltr"`.
- Digits follow `Intl` for the locale (Western or locale digits).
- Punctuation follows the paragraph direction.

## Text expansion
- Translations run longer than English: about 30–40% for full sentences (German, Finnish, French), up to 200–300% for very short labels.
- No fixed widths on buttons, tabs, badges, nav items: use `min-w-*`, not `w-*`. Allow wrapping.
- Truncate only when a tooltip or the full text is available. Overflowing navigation collapses to "More".
- Test with pseudo-localization (accented, ~40% longer strings like `[Šéţţîñĝš ~~~~]`) and with the longest real language.
- CJK is shorter but needs the same or larger font size and about 1.7 line height.

## Fonts per script
Latin families like Inter don't include Arabic, Hebrew or CJK. Add a script font to the stack.

~~~css
@theme { --font-sans: "Inter", "Noto Sans Arabic", "Noto Sans JP", ui-sans-serif, system-ui, sans-serif; }
~~~
| Script | Google Fonts |
|---|---|
| Arabic | Noto Sans Arabic, IBM Plex Sans Arabic, Cairo, Tajawal |
| Hebrew | Noto Sans Hebrew, Rubik |
| CJK | Noto Sans JP / KR / SC / TC |

- Load only the subsets for active locales: `next/font/google` with `subsets: ["arabic"]`, or the CDN `<link>` `family=` list per locale (see `foundations/typography.md`).
- Arabic: no letter-spacing (breaks joined letters), no `uppercase`, no italics; size +1–2px and line height about 1.8 relative to Latin.
- Never fake bold or italic on CJK.

## Locale formatting
| Data | Use | Never |
|---|---|---|
| Dates | `Intl.DateTimeFormat(locale, { dateStyle: "medium" })` | Hand-built "12/13/2026" |
| Relative time | `Intl.RelativeTimeFormat` | Hard-coded "2 days ago" strings |
| Numbers | `Intl.NumberFormat(locale)` | Manual commas |
| Currency | `Intl.NumberFormat(locale, { style: "currency", currency: "EUR" })` | "$" + amount |
| Plurals | `Intl.PluralRules` or ICU `{count, plural, one {# item} other {# items}}` | `n + " items"` |
| Lists | `Intl.ListFormat` | Joining with ", " and " and " |

- Store UTC, display in the user's timezone. First day of week and 12/24h vary by locale.
- One "Full name" field rather than first/last.
- Address and phone formats vary by country: country select first, phone input with country code.

## Strings
- Every UI string lives in message files, keyed by meaning (`settings.billing.title`).
- Never concatenate fragments. Write full sentences with named placeholders: `{name} invited you to {workspace}`.
- No text inside images. Leave room for gender and plural variants.
- Format dates and numbers at render, not in the message.

## Language switcher
- Show each language in its own name and script ("Deutsch", "العربية", "日本語"), not flags.
- Place it in the footer and in settings. Persist the choice.
- Keep the user on the same page when switching.

## Do / Don't
| Do | Don't |
|---|---|
| `ms-4`, `ps-6`, `text-start` | `ml-4`, `pl-6`, `text-left` |
| Mirror arrows, chevrons, progress | Mirror photos, logos, play controls |
| `Intl` for dates, numbers, currency | Hand-formatted strings |
| `min-w-*` and wrapping buttons | Fixed-width buttons and tabs |
| Script-specific font per locale | Latin font fallback for Arabic or CJK |
| Full sentences with placeholders | Concatenated string fragments |
| Language names in their own script | Flags as language icons |
| `<bdi>` around LTR runs in RTL text | Raw URLs scrambling the sentence |
