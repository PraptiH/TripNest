# Anti-patterns: "Generic AI UI" and exact fixes

Load when: reviewing or finishing any UI; run this as a final pass before returning code.

## Visual clichés
| # | Mistake | Why it fails | Exact fix |
|---|---|---|---|
| 1 | Purple→pink/indigo gradient hero on white, gradient text on every heading | Instantly reads as template; unrelated to brand | Pick one accent from a preset (`aesthetics/`). Use a same-hue low-saturation wash `from-blue-50 to-white`; gradient text only for one word, ≥4.5:1 |
| 2 | Floating blurred blobs / orbs / 3D squiggles as the "visual" | Says nothing about the product | Show real product UI, product photo, or a specific illustration |
| 3 | Everything glassmorphism (`bg-white/10 backdrop-blur` on flat bg) | Washed out, low contrast | Glass only over rich backdrops; 1–2 layers; solid fallback (`elevation-and-borders.md`) |
| 4 | Every card has `shadow-2xl` + border + gradient + hover scale-110 | Heavy, noisy | One depth strategy: `border border-border shadow-sm`, hover `-translate-y-0.5 shadow-md` |
| 5 | 3 identical icon-title-text cards repeated for every section | Monotone; no hierarchy | Vary the pattern: alternating rows, bento, stat strip, tabbed showcase |
| 6 | Emoji, Unicode symbols (`✓ ★ → •`) or ASCII art as icons; mixed icon styles/strokes | Render differently per OS and font; no size, color or a11y control | One icon pack (Lucide, Heroicons, Phosphor or Tabler) as SVG components, `size-5`, stroke 1.5–2px; decorative icons `aria-hidden="true"`, icon-only buttons get `aria-label` |
| 7 | Pure `#000` on `#fff` + pure gray | Harsh/unstyled | Tinted neutrals (`#0F172A` / `#475569`) |

## Layout and spacing
| # | Mistake | Exact fix |
|---|---|---|
| 8 | Cramped padding (`p-2`/`py-8` sections, 8px card padding) | Cards `p-6`; sections `py-16 md:py-24 lg:py-32`; gaps from 4/8-grid |
| 9 | Full-width paragraphs (120+ chars/line) | `max-w-prose` / `max-w-2xl` |
| 10 | Everything centered | Left-align body; center only short hero/CTA blocks |
| 11 | Inconsistent radii (4px button, 16px input, 24px card, 0 modal) | One radius family per preset; nested radius = outer − padding |
| 12 | Different container widths per section | One `max-w-7xl` container + consistent gutters |
| 13 | Hero that fills 100vh with nothing below hinting scroll | Hero `pb-16 md:pb-24`, next section peeks |
| 14 | Desktop-only layout, tiny tap targets | Mobile-first; `grid-cols-1` base; targets ≥44px |

## Typography and copy
| # | Mistake | Exact fix |
|---|---|---|
| 15 | Low-contrast gray text (`text-gray-400` on white) | Muted ≥4.5:1: `#475569` / `#64748B` |
| 16 | Weak hierarchy: H1 ≈ 1.5× body, all weights 500 | H1 `text-5xl+` semibold; 3 levers: size/weight/color |
| 17 | Buzzword copy: "Revolutionize your workflow with AI-powered next-gen solutions" | Concrete subject-verb-object: "Turn support emails into tickets automatically" |
| 18 | Fake social proof: invented logos, "10,000+ happy customers", stock avatars named "John D." | Use real data or clearly mark `[placeholder]`; specific results, real names |
| 19 | Lorem ipsum / "Feature One" left in | Write real benefit headlines (≤6 words) |
| 20 | CTA copy "Submit", "Click here", "Learn more" everywhere | Outcome verb: "Start free trial", "Get my quote" |
| 21 | Three CTAs of equal weight in the hero | 1 primary, 1 ghost secondary |
| 22 | ALL CAPS paragraphs, tracking on lowercase body | Caps only for ≤3-word labels with `tracking-wider` |

## States and interaction
| # | Mistake | Exact fix |
|---|---|---|
| 23 | Missing hover/focus/active/disabled/loading states | Define all 5 for each interactive element; `focus-visible` ring 2px |
| 24 | `outline-none` with no replacement | `focus-visible:outline-2 outline-offset-2 outline-accent` |
| 25 | Hover-only information | Visible by default; hover is enhancement |
| 26 | `transition-all duration-500` with bounce | `transition-colors duration-150 ease-out`; transform/opacity only |
| 27 | API call or data fetch without loading, empty, error and data states | Render all four: skeleton, empty state with action, inline error with retry, data (`components/overlays-and-feedback.md`) |
| 28 | Color-only status (red/green dots) | Icon + text + color |
| 29 | Placeholder as label | Visible `<label>` above input |
| 30 | Modals for everything, "Are you sure?" Yes/No | Specific verbs; undo toasts for reversible actions |
| 31 | Auto-playing carousels, parallax without reduced-motion | Static grid; `motion-safe:` variants |

## Dark mode
- Don't invert; define dark tokens. Elevation = lighter fill, not black shadows. Dark muted text ≥4.5:1 (`#A1A1AA` on `#0A0A0B` passes; `#71717A` doesn't). Off-white text, not `#fff`. Reduce image brightness slightly (`dark:brightness-90`).

## Technical polish
- Unsized images → CLS: set `width/height` or `aspect-*`. Hero image `fetchpriority="high"`, others `loading="lazy"`.
- Div-buttons, missing `alt`, heading skips (h1→h4), one `<h1>` per page, landmarks (`header nav main footer`).
- Text on images without scrim: add `bg-gradient-to-t from-black/60`.
- Hard-coded hex in components: use tokens.
- 375px horizontal scroll: check `overflow-x` offenders (fixed widths, long words: `break-words`).
- Local font files (`.woff2` in `public/`, hand-written `@font-face`, `@fontsource/*`): use `next/font/google` in Next.js, the Google Fonts CDN `<link>` elsewhere (`foundations/typography.md`).

## Final self-review (answer yes to all)
1. Can a stranger say what this is in 5 seconds? 2. One obvious primary action per screen? 3. All text ≥ 4.5:1 (3:1 large)? 4. Spacing only from the 4/8 scale? 5. ≤ 2 font families, ≤ 3 radii, 1 accent? 6. Every interactive element has focus/hover/disabled? 7. Works at 375px and 1440px? 8. Reduced-motion respected? 9. No fake stats/logos/lorem? 10. Every data fetch handles loading/empty/error/data? 11. Icons from one pack, no emoji or symbol icons? 12. Fonts via `next/font/google` or the Google Fonts CDN?
