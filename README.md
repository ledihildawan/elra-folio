# Elra Folio

A modern, editorial creative portfolio template built with **Vite**, **Vituum + PostHTML**, **BEM + CSS Layers**, and **CSS Scroll-Driven Animations**.

## Features

- **Editorial 16:9 Canvas:** Crimson & cream design system with fluid typography (`Lobster`, `Playfair Display`, `Montserrat`, `DM Sans`).
- **Modular Architecture:** Split HTML partials (`<include>` via PostHTML), BEM-structured CSS with `@layer` cascade control, and local `@fontsource/*` + `@hugeicons/core-free-icons`.
- **Responsive & Accessible:** Container queries (`@container`), `prefers-reduced-motion` support, and subtle CSS scroll-driven reveal animations (`animation-timeline: view()`).
- **Social Embeds & Lightbox:** Unified 3-column social media embed grid (Instagram, TikTok, X, YouTube) and interactive portfolio lightbox.

## Project Structure

```text
├── public/
│   └── images/          # Local images & app icons (.jpg, .webp)
├── src/
│   ├── components/      # HTML partials (hero, about, skills, brands, social, talent, collaboration, contact, overlays)
│   ├── pages/           # Entry HTML (index.html)
│   ├── scripts/         # App logic, local font & Hugeicons imports (main.js)
│   └── styles/          # Modular CSS (reset, tokens, layout, sections, overlays, utilities, main)
└── vite.config.js       # Vite + Vituum + PostHTML configuration
```

## Quick Start

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deployment (GitHub Pages)

1. Push to `main` and enable **Settings → Pages → Source: GitHub Actions**.
2. For a root domain (`username.github.io` or a custom domain), set `base: '/'` in `vite.config.js` (the `/elra-folio/` subpath is only for this repository's demo).

## License

[MIT](./LICENSE)
