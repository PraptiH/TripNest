# Preset: Dark Dev Tool

**Use for**: developer platforms, CLIs, APIs, observability, AI infra, docs/landing for technical audiences.
**Dribbble signals**: the "Dark UI" tag (23k+ shots) and "Dark Mode Landing Page" show near-black canvases, hairline borders, one neon-ish accent, mono type accents, glowing hero focal point, dense dashboards.
**Feel**: precise, fast, technical. Pair with `layouts/dashboards-and-apps.md` and `components/tables-and-data.md`.

## Palette (dark-first)
| Role | Hex | Contrast / note |
|---|---|---|
| bg | `#0A0A0B` | page |
| surface | `#111113` | cards, sidebar |
| raised | `#18181B` | popovers, hovered rows (zinc-900) |
| border | `#27272A` | hairline (zinc-800; decorative 1.3:1) |
| border-strong (inputs) | `#52525B` | 2.6:1 on bg |
| fg | `#FAFAFA` | 19.0:1 |
| muted | `#A1A1AA` | 7.7:1 |
| subtle (disabled/meta only) | `#71717A` | 4.1:1 — not for body |
| accent | `#34D399` (emerald-400) | 10.3:1 on bg |
| accent-fg | `#052E1B` | 7.7:1 on accent |
Alt accents: cyan `#22D3EE`, violet `#A78BFA` (use one only). Glow: `radial-gradient(40% 40% at 50% 0%, rgb(52 211 153 / 0.18), transparent)`.

## Tokens
~~~css
.dark, :root.dev { --bg:#0A0A0B; --surface:#111113; --raised:#18181B; --border:#27272A; --border-strong:#52525B;
  --fg:#FAFAFA; --muted:#A1A1AA; --accent:#34D399; --accent-fg:#052E1B; }
~~~

## Type
Geist or Space Grotesk 600 headings, Inter body, **Geist Mono / JetBrains Mono** for eyebrows, badges, code, numbers. H1 `text-5xl md:text-7xl font-semibold tracking-[-0.03em]` with gradient text `bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent` (keep ≥4.5:1 at the darkest stop).

## Shape and depth
- Radius: `rounded-md` (6px) controls, `rounded-lg` (8px) cards — sharper than SaaS.
- Depth by border + fill, not shadow: `border border-zinc-800 bg-zinc-950`, hover `border-zinc-700`. Top highlight `shadow-[inset_0_1px_0_rgb(255_255_255/0.05)]`.
- Dotted/grid background: `bg-[radial-gradient(rgb(255_255_255/0.06)_1px,transparent_1px)] bg-[size:24px_24px]` masked to fade out.

## Signature moves
- Mono eyebrow with status dot: `font-mono text-xs uppercase tracking-wider text-accent`.
- Terminal / code card in hero: `rounded-lg border border-zinc-800 bg-zinc-950 font-mono text-sm` with traffic-light dots, copy button, command like `npx create-app` in a pill.
- Keyboard hints: `<kbd class="rounded border border-zinc-700 bg-zinc-900 px-1.5 font-mono text-xs">⌘K</kbd>`.
- Changelog/metrics rows in mono with `tabular-nums`; sparkline charts in accent at 1.5px stroke.
- Command palette, status badges (`bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/20`).

## Do / Don't
| Do | Don't |
|---|---|
| Lighten fills for elevation | Black shadows on black |
| One glow, one focal point | Neon glows on every card |
| Off-white text `#FAFAFA` | `#FFFFFF` on `#000` (halation) |
| Real code and real CLI output | Fake "lorem" code blocks |
| Input borders ≥3:1 | `border-zinc-800` inputs (invisible) |
## Starter snippets
~~~html
<!-- Terminal card -->
<div class="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 shadow-[inset_0_1px_0_rgb(255_255_255/0.05)]">
  <div class="flex items-center gap-1.5 border-b border-zinc-800 px-4 py-3">
    <span class="size-2.5 rounded-full bg-zinc-700"></span><span class="size-2.5 rounded-full bg-zinc-700"></span><span class="size-2.5 rounded-full bg-zinc-700"></span>
  </div>
  <pre class="p-4 font-mono text-sm leading-6 text-zinc-300"><code>$ npx create-app@latest</code></pre>
</div>
<!-- Primary / secondary buttons -->
<a class="h-11 rounded-md bg-emerald-400 px-5 text-sm font-semibold leading-[2.75rem] text-emerald-950 hover:bg-emerald-300">Get started</a>
<a class="h-11 rounded-md border border-zinc-700 px-5 text-sm font-medium leading-[2.75rem] text-zinc-100 hover:bg-zinc-900">Read the docs</a>
~~~

## When not to use
Consumer/lifestyle brands, healthcare, children's products, or any audience that expects warmth. Prefer `clean-saas` or `bold-startup`.
