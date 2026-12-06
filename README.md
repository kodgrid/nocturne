# Nocturne — a photography portfolio template

A dark, editorial portfolio template for a documentary or fine-art photographer. Built as plain HTML, CSS and JavaScript: no framework, no build step, no dependencies to install. Upload the folder and it runs.

**Live demo:** https://nocturne-6ur.pages.dev

## What it is

Nocturne is built around one idea: the photograph is the page. A full-bleed hero, a series index where the image follows your cursor, and series pages that read like a printed sequence with plate numbers and times under each frame.

It is made for: documentary photographers, fine-art photographers, photo studios, and anyone whose work is images rather than paragraphs.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Hero, statement, series index with cursor-following previews, feature split, press quote, contact CTA |
| `work.html` | All series as a two-column index |
| `series.html` | A single series: facts panel, stacked image sequence with plate captions |
| `about.html` | Portrait, biography, clients, exhibitions |
| `prints.html` | Print editions with sizes and prices |
| `contact.html` | Contact form, studio details |

Every page shares the same header, footer and design tokens, so a new page is a copy of an existing one with the middle replaced.

## Design system

- **Type:** Instrument Serif for display, Inter for text. Both self-hosted in `assets/fonts` (woff2, subset per script). No Google Fonts request at runtime.
- **Colour:** near-black `#0b0b0c`, warm paper `#efeae1`, one copper accent `#c4693c` used sparingly. All tokens are at the top of `assets/css/main.css` under `:root`.
- **Layout:** a single `.wrap` container capped at 1480px, a 12-column split for editorial blocks, and fluid `clamp()` spacing so it breathes on large screens without breaking small ones.
- **Motion:** scroll reveals via IntersectionObserver, image scale on hover, cursor-following preview on the series index. Everything is disabled under `prefers-reduced-motion`.

## Customising it

1. **Colours and type** — edit the custom properties in `:root` in `assets/css/main.css`. Change four values and the whole site changes.
2. **Images** — replace the files in `assets/img`. The layout expects landscape 3:2 images for series covers and a 16:9 hero; portrait images work in the `about.html` slot.
3. **Copy** — every page is plain HTML. Search for the text you want to change.
4. **Series** — duplicate `series.html`, change the title, facts and image stack, and point the `work.html` cards at the new file.
5. **Contact form** — the form opens the visitor's mail app by default. To collect messages directly, set `data-endpoint` on the `<form>` to a Formspree, Web3Forms or custom endpoint. The script posts JSON and shows success and error states.
6. **Fonts** — swap the files in `assets/fonts` and the `@font-face` rules in `assets/css/fonts.css`.

## Deploying

Any static host works: Netlify, Cloudflare Pages, Vercel, GitHub Pages, or plain shared hosting.

Cloudflare Pages, from this folder:

```bash
npx wrangler pages deploy . --project-name your-project
```

Netlify: drag the folder onto the Netlify dashboard, or `netlify deploy --prod --dir .`.

## Accessibility and performance

- Semantic landmarks, a skip link, visible focus rings and labelled form fields.
- Images carry `width` and `height` so nothing jumps while loading, and everything below the hero is lazy-loaded.
- No layout-shifting webfont swaps: fonts are preloaded and self-hosted.
- Tested at 360px, 768px, 1024px and 1440px+.

## Content

All names, clients, exhibitions, prices and photographs in this template are sample content for the demo. Replace them with your own before publishing.

## Licence

One licence per end product. You may use the template for a client project or your own site; you may not resell or redistribute the template itself.

---

Built by [Kodgrid](https://github.com/kodgrid).
