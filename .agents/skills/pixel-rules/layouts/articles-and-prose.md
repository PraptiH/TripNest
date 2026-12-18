# Articles and Prose

Load when: blog posts, articles, docs pages, changelogs, long-form reading, blog index pages.
Pair with: `foundations/typography.md`, `aesthetics/editorial-minimal.md`, `components/cards-and-containers.md`.
Dribbble context: the `article_page` tag has 500+ shots, led by typography-first layouts (Lens by George Olaru), monochrome palettes with refined type and atmospheric media (tubik blog page), and Untitled UI blog posts with rich text and a table of contents.

## Reading rules
| Property | Value |
|---|---|
| Measure | 60–75 characters per line: `max-w-prose` (65ch) |
| Body size | `text-lg` (18px) desktop, 16–17px mobile |
| Line height | 1.65–1.75: `leading-relaxed` or `leading-7`–`leading-8` |
| Paragraph spacing | `mt-6` (about one line) |
| Heading spacing | More space above than below: h2 `mt-12 mb-4`, h3 `mt-8 mb-3` |
| Alignment | Left-aligned, never justified |
| Wrapping | `text-pretty` on paragraphs, `text-balance` on headings |
| Body color | `text-fg`, contrast ≥ 7:1 where possible, never light gray |

## Tailwind Typography
~~~css
@plugin "@tailwindcss/typography";
~~~
(Tailwind v3: `plugins: [require("@tailwindcss/typography")]`.)

~~~html
<article class="prose prose-lg prose-neutral dark:prose-invert mx-auto prose-headings:font-display prose-headings:tracking-tight prose-a:text-accent prose-a:underline-offset-4 prose-img:rounded-xl">…</article>
~~~
Map the plugin colors to the semantic tokens instead of keeping its default gray.

## Article header
- Category eyebrow (link), then title `text-4xl md:text-5xl font-semibold tracking-tight text-balance`.
- Dek (subtitle) `text-xl text-muted`.
- Byline row: author avatar `size-10`, name, `<time datetime>` date, reading time.
- Hero image `aspect-[16/9]`: wide (`max-w-5xl`) or full-bleed, with a caption.

## Layout and breakouts
Centered text column; wider media breaks out of it with the grid pattern.

~~~css
.article { display: grid; grid-template-columns: 1fr min(65ch, 100% - 2rem) 1fr; }
.article > * { grid-column: 2; }
.article > .wide { grid-column: 1 / -1; max-width: 64rem; justify-self: center; }
~~~
- Table of contents (Untitled UI pattern): right rail on `lg:` only, `sticky top-24`, `text-sm`, highlights the current heading.
- Mobile: collapsible "On this page" above the body.
- Add a TOC only for articles with 4+ headings. Optional thin reading-progress bar at the top.

## Body elements
| Element | Spec |
|---|---|
| Links | Underlined, `underline-offset-4`, accent color; visited style not required |
| Blockquote | `border-s-2 border-accent ps-4 italic` |
| Pull quote | Larger `text-2xl`; at most 1 per article |
| Inline code | `font-mono text-[0.9em] bg-surface rounded px-1` |
| Code block | `font-mono text-sm`, `overflow-x-auto`, Copy button, language label, syntax theme matching light/dark |
| Images | `figure` + `figcaption text-sm text-muted`, width/height set, `loading="lazy"`, real alt text |
| Tables | Wrap in `overflow-x-auto`, `tabular-nums` |
| Callouts | Note/tip/warning: icon from the icon pack + tinted surface + `border-s` |
| Lists | `ps-6`, `space-y-2` |
| Footnotes | Superscript links, list at the end, back-links |
| `hr` | Section break with generous space |

## End of article
- Author bio card.
- Share links: copy link + 2–3 networks, icon-pack icons with text labels.
- Related posts: 3 cards. Newsletter signup: one field + button.
- Previous/next links for series and docs.

## Blog index
- Featured post first (large card or split), then grid `sm:grid-cols-2 lg:grid-cols-3 gap-8`.
- Card: image `aspect-[16/9] rounded-xl`, category, title (`line-clamp-2`), excerpt (`line-clamp-3`), author + date.
- Category filter as tabs or pills. Pagination or "Load more" (see `components/tables-and-data.md`).
- Fetching: render loading, empty, error and data states (see `components/overlays-and-feedback.md`).

## Docs and changelog pages
| Page | Spec |
|---|---|
| Docs | Left nav `w-64`, content `max-w-prose`, right TOC; previous/next links at the bottom |
| Changelog | One entry per release: `<time>` + version, then grouped lists (Added, Fixed, Changed); newest first |
| Heading anchors | Every h2/h3 has an `id` and a hover link icon; keep `scroll-mt-24` under sticky headers |

## Editorial style (tubik, Lens)
Editorial looks come from type and space, not decoration: monochrome palette, one display serif, generous margins, atmospheric full-bleed images.

## Do / Don't
| Do | Don't |
|---|---|
| `max-w-prose` text column | Full-width text lines |
| 18px body, `text-fg` | 14px gray body |
| Underlined links | Color-only links |
| Real captions and alt text | Missing alt, empty `figcaption` |
| Sticky TOC on long posts | TOC on a 3-paragraph post |
| One display face + one text face | Three typefaces |
| `prose-invert` with token colors in dark mode | Pure white text on pure black |
| Wide media via breakout grid | Images squeezed into the text column |
