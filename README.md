# Planit — Launch Webpage

Static landing + SEO pages for [Planit](https://www.getplanit.app/), by Buildit Labs.

## Features

- Responsive landing (waitlist via Formspree)
- Spanish / multi-language switcher on the home page
- Legal pages at `/privacidad/` and `/terminos/` (indexed)
- Money pages, blog guides, and free tools (SEO sprint)
- Structured data, sitemap, Open Graph

## Project structure

| Path | Purpose |
|------|---------|
| `index.html` | Home / waitlist landing |
| `index.css` / `site.js` / `legal.js` | Landing styles, i18n, legal modals |
| `content.css` / `content.js` | Shared styles/scripts for SEO pages |
| `scripts/build-seo-pages.mjs` | Regenerates money/blog/tool pages |
| `organizar-*/`, `dividir-gastos/`, … | Money pages |
| `blog/` | Guides |
| `herramientas/` | Free web tools |
| `privacidad/`, `terminos/` | Legal (static ES) |
| `sitemap.xml` | Search sitemap |

## Local preview

```bash
python3 -m http.server 8080
```

Open http://localhost:8080

## Regenerate SEO pages

```bash
node scripts/build-seo-pages.mjs
```

Then re-embed legal if needed (Spanish static from `legal.js`):

```bash
node -e "/* see scripts; or re-run the legal embed snippet in README history */"
```

Prefer editing copy in `scripts/build-seo-pages.mjs` and regenerating.

## Deploy

**GitHub Pages** → `www.getplanit.app` (`CNAME`). Push to `main`.

After deploy: resubmit sitemap in [Google Search Console](https://search.google.com/search-console).

## Configuration

In `site.js`:

- `formspreeEndpoint`
- `contactEmail` / `supportEmail`
