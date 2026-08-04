---
title: Titanium Gaze Museum
date: 2026-08-03 20:00:00
cover: /img/covers/titanium-gaze-museum.jpg
tags:
  - React
  - Three.js
  - Express
  - SQLite
categories:
  - Projects
---

> A photography portfolio with a cinematic frontend and a small backend — a gaze that guards memory, a museum of light and the wild.

Titanium Gaze Museum pairs a single-page, snap-scrolling frontend — featuring a 3D interactive "gaze" head rendered with Three.js and a custom cursor — with a small Express + SQLite backend that powers a password-protected **Dark room** admin for uploading and editing works.

<!-- more -->

## Highlights

- **3D "Gaze" hero** — an interactive titanium-crystal head/eye scene built on Three.js, reactive to the active overlay state.
- **Collections & archive** — curated groups and a full archive with a modal gallery and layered photo-detail view.
- **Dark room admin** — a single shared password gates upload, edit, and delete of photos plus the four replaceable header images.
- **Self-contained** — the production frontend is bundled into a single `index.html` via `vite-plugin-singlefile`, and SQLite is seeded on first run so the public site is never empty.
- **Hardened by default** — Helmet headers, rate limiting, `timingSafeEqual` password check, `httpOnly` session cookies, image-only uploads.

## Tech stack

| Layer | Choice |
| --- | --- |
| Frontend | React 19, Vite 7, TypeScript, Tailwind CSS 4, Three.js, GSAP |
| Backend | Express 4, better-sqlite3, multer, cookie-session |
| Security | helmet, express-rate-limit, timingSafeEqual |
| Storage | local SQLite + uploaded files |

## Links

- **Source:** [github.com/Titanium-bullet/Titanium-gaze-museum](https://github.com/Titanium-bullet/Titanium-gaze-museum)

A full-stack portfolio in one repo — a Three.js frontend, a real auth-gated admin, and a resilient single-file production build.
