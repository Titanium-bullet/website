# Titanium Note

> Personal site & project portfolio of **Ruihua Chen** — a Data Science student at the University of Melbourne.

🔗 **Live:** <https://titanium-bullet.github.io/>

Built with [Hexo](https://hexo.io) and the [hexo-theme-async](https://hexo-theme-async.imalun.com/) theme. The site is a portfolio of four browser-based projects — covering WASM game engines (Stockfish / GNU Go) and 3D web experiments (Three.js).

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Static generator | Hexo 8 |
| Theme | hexo-theme-async |
| Language | English |
| Deploy | GitHub Actions → GitHub Pages |

## Repository structure

```
├── _config.yml            # Hexo site config (title, author, URL, …)
├── _config.async.yml      # Theme config (nav, sidebar, banner, covers, …)
├── source/
│   ├── _posts/            # Project introductions (Markdown)
│   ├── about/index.md     # About page
│   ├── img/
│   │   ├── covers/        # Post cover images
│   │   ├── banner.jpg     # Homepage banner background
│   │   ├── avatar.jpg     # Sidebar avatar (add your own)
│   │   └── logo.svg       # "TN" header logo
│   └── css/custom.css     # Style overrides (loaded after theme CSS)
├── .github/workflows/     # CI: build & deploy to Pages
└── package.json
```

## Local development

**Prerequisites:** Node.js 20+ and npm.

```bash
npm install          # install dependencies
npm run server       # dev server at http://localhost:4000
npm run build        # generate static files into ./public
npm run clean        # clear cache & ./public
```

> If port 4000 is already in use, free it first: `lsof -ti :4000 | xargs kill`.

## Adding a project intro

Create a Markdown file in `source/_posts/` with front matter:

```yaml
---
title: Project Name
date: 2026-08-01 12:00:00
cover: /img/covers/your-cover.jpg   # optional; falls back to covers/default.jpg
tags:
  - React
categories:
  - Projects
---
```

Drop the cover image into `source/img/covers/`. The existing posts follow a uniform template — tagline, Highlights, Tech stack, Links — copy one as a starting point.

## Customization

- **Site identity:** `_config.yml` (`title`, `author`, `description`, `keywords`).
- **Theme options:** `_config.async.yml` — navigation (`top_bars`), sidebar (`typedText`, `info`, `social`), banner text/background, cover defaults.
- **Style overrides:** `source/css/custom.css`, registered via `cdn.css` in `_config.async.yml`. It loads *after* the theme stylesheet, so it wins on specificity.

## Deployment

Deployment is automatic. Every push to `main` triggers [`.github/workflows/pages.yml`](.github/workflows/pages.yml), which installs dependencies, runs `npm run build`, and publishes `./public` to GitHub Pages.

Make sure the repository **Settings → Pages → Source** is set to **GitHub Actions**.

---

© Ruihua Chen. Content licensed under CC BY-NC-SA 4.0 unless otherwise stated.
