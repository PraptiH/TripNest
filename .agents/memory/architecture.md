# Architecture

## Stack
- Next.js 16.5.3 App Router, React 19.3.1, TypeScript, and Tailwind CSS 4.
- Framer Motion 15.0.3 powers client-side entrance, scroll, and interaction animations.
- Global page styles and design tokens live in `src/app/globals.css`.
- `src/app/page.tsx` is a client component; `src/app/layout.tsx` supplies fonts and metadata.

## Layout
- The single home page contains the navigation, hero, report feed, explainer, contribution form, and footer.
- The project uses npm scripts in `package.json`.
