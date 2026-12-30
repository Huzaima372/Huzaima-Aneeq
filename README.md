# Huzaima Aneeq — Portfolio

A production-ready, frontend-only React portfolio for an AI/ML engineer. Dark + light theme, JSON-driven content, animated neural-network visuals instead of stock imagery, and auto-loading certificate/achievement galleries.

For recent work, visit [Huzaima Aneeq’s current portfolio](https://huzaima.aneeqorax.site/).
For project enquiries and studio services, see [ANEEQORAX](https://aneeqorax.site/).

## Stack

React 19 · Vite · React Router · Framer Motion · Tailwind CSS v4 · React Icons · React Helmet Async · React Markdown · React Type Animation

No backend. Everything renders from the JSON files in `src/data/`.

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # outputs to /dist
npm run preview    # serve the production build locally
```

## Editing content

Everything on the site comes from `src/data/*.json` — no component code needs to change to update copy:

| File | Controls |
|---|---|
| `profile.json` | name, roles, summary, contact, education, research interests |
| `socials.json` | GitHub / LinkedIn / Hugging Face / email icons + links |
| `skills.json` | skill categories, icons (from `react-icons`), proficiency % |
| `experience.json` | internship timeline |
| `projects.json` | project cards + detail pages |
| `certifications.json` | curated titles for images in `public/certificates` |
| `blogs.json` | blog posts (markdown in the `content` field) |

### Certificates & achievements — the "drop a file, it appears" behavior

This is a static frontend site, so a browser can't literally scan a folder at runtime — there's no server to ask. What it *can* do (and does) is auto-load at **build time** via `import.meta.glob`:

1. Drop a new image into `public/certificates/` (or `public/achievements/`).
2. Run `npm run dev` or `npm run build` again.
3. It appears in the gallery automatically — no component code touched.

For certificates, if you want a nicer title/issuer/year than the auto-generated one (derived from the filename), add a matching entry to `src/data/certifications.json` with the same `image` path.

Nine of your Coursera certificates currently have generic "Coursera Course Certificate" placeholder titles in `certifications.json` (the source PDFs use anonymized filenames like `Coursera_CEKCYKG47JRB.pdf`, so I couldn't read the exact course name off them). Open each certificate to confirm the title and update the JSON entry.

### Demo videos

Your six local demo `.mp4` files were **not** embedded directly (they'd have made the repo heavy). Project links currently point to your shared Google Drive folder:
`https://drive.google.com/drive/folders/1HwId8lisjaWeG4Pku4Y3OKvXYi2LJsgi`

To link a specific project straight to its own video instead of the whole folder, upload it individually (YouTube unlisted, or a direct Drive file-share link) and paste that URL into that project's `links.video` field in `projects.json`.

### Contact form

There's no backend, so the form currently opens the visitor's email client pre-filled with their message (`src/pages/Contact.jsx`). To collect submissions without standing up a server, swap the `handleSubmit` function for a [Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com) call — both have free tiers and a two-line integration.

## Design system

Colors are CSS custom properties in `src/index.css` (`--bg-primary`, `--accent-primary`, etc.), swapped by toggling a `theme-dark` / `theme-light` class on `<html>` — see `src/context/ThemeContext.jsx`. Both palettes match the spec exactly (dark: `#071A14` / emerald `#22C55E`; light: white / `#16A34A`).

Instead of stock/Google imagery, the site uses:
- **`NeuralBackground.jsx`** — an animated SVG node-and-edge graph (a literal nod to neural networks) used behind the hero and 404 page.
- **`ProjectThumb.jsx`** — generated, category-tinted SVG thumbnails for project cards (no scraped screenshots).
- **`Logo.jsx`** — a hexagonal "HA" node mark used in the navbar/footer instead of a generic logo.
- Your own two uploaded photos, background-removed, for the hero and About sections.

## Deployment

**Vercel** — a `vercel.json` rewrite is included so client-side routes (e.g. `/projects/some-slug`) don't 404 on refresh. Just import the repo in Vercel; build command `npm run build`, output directory `dist`.

**Netlify** — `public/_redirects` is included for the same reason. Build command `npm run build`, publish directory `dist`.

**GitHub Pages** — GH Pages doesn't support server-side rewrites, so deep links need the [SPA 404-redirect trick](https://github.com/rafgraph/spa-github-pages), or switch `BrowserRouter` to `HashRouter` in `src/main.jsx` for simplicity.

## Performance notes

- Every route is code-split with `React.lazy` (see `src/App.jsx`) — the largest single chunk is ~225KB (react-router/react-dom vendor bundle).
- `react-icons` are imported individually via `src/utils/iconMap.js` rather than wildcard-imported, which keeps the icon chunk to ~60KB instead of several MB.
- Images are `loading="lazy"` in the certificate/achievement galleries.

## SEO

`index.html` includes meta description, keywords, Open Graph, Twitter Card and a `Person` JSON-LD block. Per-page `<title>`/`<meta description>` are set via `react-helmet-async` in each page component. `public/robots.txt` and `public/sitemap.xml` are included — update the domain in both once you know your final deploy URL.
