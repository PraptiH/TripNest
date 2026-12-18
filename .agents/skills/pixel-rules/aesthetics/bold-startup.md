# Preset: Bold Startup

**Use for**: consumer apps, creator tools, fintech-for-Gen-Z, events, early-stage products that need personality and memorability.
**Dribbble signals**: Dribbble's trends piece cites nostalgia and microinteractions; trending web shots mix oversized type, saturated flat color blocks, thick outlines, stickers, hard shadows (neo-brutalist) and playful illustration.
**Feel**: loud, friendly, confident. Opinionated color, big type, visible borders.

## Palette
| Role | Hex | Contrast |
|---|---|---|
| bg (cream) | `#FFFBEB` | — |
| surface | `#FFFFFF` | — |
| ink / border | `#111111` | 18.2:1 on bg |
| muted | `#52525B` | 7.5:1 |
| accent (tomato) | `#FF4D2E` | **black text** on it 5.7:1 ✔; white on it 3.3:1 ✘ (large text only) |
| accent-2 (blue) | `#3B5BFF` | white on it 5.1:1 ✔ |
| accent-3 (sun) | `#FFD60A` | always with black text |
| accent-4 (mint) | `#7CF2C0` | always with black text |
Rule: ink `#111` for text on every colored block. Use max 2 saturated colors per section; the rest cream/white.

## Tokens
~~~css
:root { --bg:#FFFBEB; --surface:#fff; --raised:#fff; --border:#111; --border-strong:#111;
        --fg:#111; --muted:#52525B; --accent:#FF4D2E; --accent-fg:#111; --pop:#FFD60A; --blue:#3B5BFF; }
@theme { --shadow-hard: 4px 4px 0 #111; --shadow-hard-lg: 8px 8px 0 #111; }
~~~

## Type
Bricolage Grotesque 800 (or Space Grotesk 700) for headings, DM Sans 400/500 body. H1 `text-6xl md:text-8xl font-extrabold leading-[0.95] tracking-[-0.03em]`, sometimes uppercase. Highlight a word with a marker block: `<span class="bg-[#FFD60A] px-2 -rotate-1 inline-block">word</span>`. Marquee strip of repeated phrases in `text-2xl font-bold uppercase`.

## Shape and depth (neo-brutalist)
- Border **2px solid #111** on cards, buttons, inputs. Radius 8–16px (`rounded-xl`) or fully square.
- Hard offset shadow `shadow-[4px_4px_0_#111]`; hover: `hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111]`; active: `active:translate-x-1 active:translate-y-1 active:shadow-none`.
- Cards colored per-feature (yellow, mint, blue, tomato) with ink text; slight rotations (`rotate-1` / `-rotate-1`, max 2°) on stickers only.

## Signature moves
- Hero: huge headline + one sticker badge ("New!") + big chunky CTA + app mockup breaking out of its container.
- Buttons: `h-12 rounded-xl border-2 border-[#111] bg-[#FF4D2E] px-6 font-bold text-[#111] shadow-[4px_4px_0_#111]`.
- Playful illustrations and icons from one icon pack (Phosphor `fill`/`duotone` or Lucide at stroke 2px), same ink color; no emoji, no generic 3D blobs.
- Scroll marquee, counters, stacked "sticky" cards, hover wiggle (≤3°, 150ms).
- Copy voice: short, human, concrete ("Split bills without the awkward text"), not buzzwords.

## Keep it usable
- Body text stays at 16–18px, ink on cream/white — the boldness lives in headings and blocks.
- Form fields: 2px ink border, `focus-visible:ring-4 ring-[#3B5BFF]/40`.
- Honor `prefers-reduced-motion` for marquee/wiggle. Keep ≥44px tap targets.
- Dark variant: bg `#111111`, cards `#1C1C1C` with 2px `#FAFAFA` borders, hard shadow `4px 4px 0 #FF4D2E`.

## Do / Don't
| Do | Don't |
|---|---|
| Commit to 2 saturated colors + ink + cream | Pastel gradients "with a bit of everything" |
| Consistent 2px borders + hard shadow set | Mix soft and hard shadows |
| Black text on yellow/tomato/mint | White text on tomato/yellow (fails) |
| Oversized, tight headlines | Small timid headline in a bold box |
| Use sparingly for enterprise/finance trust | Apply to compliance-heavy products |
## Starter snippets
~~~html
<div class="rounded-2xl border-2 border-[#111] bg-[#FFD60A] p-6 shadow-[4px_4px_0_#111] transition duration-150 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111]">
  <h3 class="text-2xl font-extrabold text-[#111]">Split bills in seconds</h3>
  <p class="mt-2 text-base text-[#111]">Snap the receipt, tag friends, done.</p>
</div>
<span class="inline-block -rotate-2 rounded-full border-2 border-[#111] bg-[#7CF2C0] px-3 py-1 text-sm font-bold text-[#111]">New!</span>
~~~
