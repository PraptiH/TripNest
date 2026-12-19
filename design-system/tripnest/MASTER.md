# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** TripNest
**Generated:** 2026-12-19 01:23:46
**Category:** General

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#1F513F` | `--color-primary` |
| Primary Dark | `#193E31` | `--green-dark` |
| Primary Hover | `#245340` | `--color-primary-hover` |
| On Primary | `#FFFFFF` | `--color-on-primary` |
| Muted On Primary | `#B8CBBF` | `--color-on-primary-muted` |
| Secondary | `#DDE8DC` | `--color-secondary` |
| On Secondary | `#1F2D28` | `--color-on-secondary` |
| Accent/CTA | `#A94328` | `--color-accent` |
| On Accent/CTA | `#FFFFFF` | `--color-on-accent` |
| Background | `#F6F4ED` | `--color-background` |
| Foreground | `#1F2D28` | `--color-foreground` |
| Card | `#FFFEFA` | `--color-card` |
| Card Foreground | `#1F2D28` | `--color-card-foreground` |
| Muted | `#ECEFE8` | `--color-muted` |
| Muted Foreground | `#53645A` | `--color-muted-foreground` |
| Border | `#DCE2D9` | `--color-border` |
| Sage Surface | `#E8EEE8` | `--color-sage-surface` |
| Destructive | `#A9362E` | `--color-destructive` |
| On Primary Destructive | `#FFD1C2` | `--color-on-primary-destructive` |
| On Destructive | `#FFFFFF` | `--color-on-destructive` |
| Ring | `#1F513F` | `--color-ring` |

**Color Notes:** Forest green signals place and trust; warm paper and rust accents make field updates feel editorial rather than promotional.

### Typography

- **Hero Font:** Barlow Condensed 700
- **Section and Card Heading Font:** Newsreader
- **Body Font:** Roboto
- **Data Font:** System monospace stack
- **Mood:** bold, travel-editorial, readable, trustworthy
- **Google Fonts:** [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed), [Newsreader](https://fonts.google.com/specimen/Newsreader), [Roboto](https://fonts.google.com/specimen/Roboto)

Use `next/font` in the root layout for Barlow Condensed, Newsreader, and Roboto; use a system monospace stack for compact dates and data labels.

### Spacing Variables

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: var(--green-dark);
  color: var(--color-on-primary);
  padding: 12px 24px;
  border-radius: 999px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  background: var(--color-primary-hover);
  transform: translateY(-1px);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: var(--color-primary);
  border: 1px solid var(--color-primary);
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}
```

### Cards

```css
.card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 12px 30px rgba(31, 45, 40, 0.06);
  transition: all 200ms ease;
  cursor: pointer;
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 200ms ease;
}

.input:focus {
  border-color: var(--color-primary);
  outline: none;
  box-shadow: 0 0 0 3px rgba(31, 81, 63, 0.16);
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Minimalism & Swiss Style with image-led travel editorial

**Keywords:** Clean, spacious, bold condensed hero, full-bleed aerial island photography, scannable report cards, high contrast

**Use:** Use one animated, full-bleed aerial island image as the hero backdrop, positioned so the island sits to the right of the headline. Keep the CTA legible; show dated sample reports in the feed below, clearly marked as examples.

**Key Effects:** Full-bleed hero image with slow zoom and scroll parallax, one-time staggered scroll reveals, animated report filtering, subtle hover feedback, and smooth section transitions. Motion uses Framer Motion and honors `prefers-reduced-motion`; keep transforms and opacity restrained for performance.

### Page Pattern

**Pattern Name:** Hero + Features + CTA

- **Conversion Strategy:** Deep CTA placement. For CTA label text, verify at least 4.5:1 against the button fill; use 7:1 only when the product explicitly targets AAA normal-text contrast. Keep focus and component boundaries independently visible. Disable hero parallax under reduced motion and render its static final state.
- **CTA Placement:** Hero (sticky) + Bottom
- **Section Order:** Hero with headline/image > Value prop > Key features (3-5) > CTA section > Footer

---

## Anti-Patterns (Do NOT Use)


### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
