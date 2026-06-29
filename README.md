# Geonu Bae Marketing Portfolio

Responsive static portfolio website for Geonu Bae, tailored for Marketing Specialist roles across global growth, email marketing, content, community, and product-led marketing.

## Sections

- Hero and professional summary
- Experience timeline
- Skills grouped by marketing, product, tools, and languages
- Projects and work samples
- Education and award recognition
- Contact links

## Run Locally

```bash
npm run dev
```

Then open:

```text
http://localhost:4173
```

You can also open `index.html` directly in a browser because the site has no build step and no external runtime dependencies.

## Verification

Run the built-in static checks:

```bash
npm run check
```

The check validates that key sections, accessibility hooks, metadata, and local assets are present.

## Tech Notes

- Lightweight static HTML, CSS, and JavaScript for fast load times.
- Responsive layout follows Tailwind-style breakpoint and spacing patterns without requiring a package install.
- Semantic landmarks, keyboard-friendly navigation, visible focus states, and reduced-motion handling are included.
- SEO metadata and JSON-LD structured data are embedded in `index.html`.
