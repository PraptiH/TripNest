# Decisions

## 2026-12-19 — Use Framer Motion for page motion
**Why:** The existing home page is a client component and needs coordinated scroll reveals, list transitions, and reduced-motion-aware interactions.
**Ruled out:** Recreating these interactions with one-off CSS animations and observers.

## 2026-12-19 — Keep interactions on the home page client boundary
**Why:** Report filtering and local report submission use React state and browser media URLs in `src/app/page.tsx`.
**Ruled out:** Moving the single-page interactions into separate client wrappers without a current need.
