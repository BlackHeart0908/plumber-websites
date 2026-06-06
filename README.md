# Plumber Websites

Demo/portfolio Astro sites for plumbing service businesses — pitched to local clients across Indore and nearby cities.

## Projects

| Folder | Business | Status |
|--------|----------|--------|
| [Indore Plumber Service](./Indore%20Plumber%20Service/) | Indore Plumber Service | ✅ Built |

## Stack

- **Astro v5** static site (file-based, no CMS)
- **Cloudflare Pages** — free hosting, auto-deploy on push
- **Vanilla CSS** with design tokens
- **Content collections** for blog + work gallery

## Deploying on Cloudflare Pages

For each project folder set:
- **Root directory:** `Indore Plumber Service` (or the relevant folder name)
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** `20`

## Adding a New City

1. Duplicate an existing folder (e.g., `Indore Plumber Service`)
2. Update all placeholder contact numbers and city names
3. Push — Cloudflare will auto-deploy
