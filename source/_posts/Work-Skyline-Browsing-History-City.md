---
title: Work Skyline
date: 2026-08-02 19:00:00
cover: /img/covers/worksky.jpg
tags:
  - Three.js
  - Chrome Extension
  - TypeScript
categories:
  - Projects
---

> A Chrome extension that visualizes your browsing history as a 3D night-city skyline — every site a building, taller means more time, color means category.

Work Skyline reads your real browsing data directly from `chrome.history` and builds a city out of it. There's no backend and no database — everything is computed locally in the browser and rendered with Three.js.

<!-- more -->

## Highlights

- **Real history, no server** — reads `chrome.history` via a Manifest V3 extension; nothing is ever uploaded.
- **Visit-gap dwell estimation** — since history records *when*, not *how long*, dwell time is approximated by attributing the gap until the next visit (capped at 30 min idle).
- **Deterministic buildings** — building style is hashed from the domain, so GitHub always looks like GitHub across reloads.
- **Top-18 skyline** — the city keeps 18 slots; low-usage sites render as low-rise houses.
- **Living city easter eggs** — bird flocks, an airplane with full aviation lights, and a drifting boat in the park lake.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 + TypeScript 5.9 |
| 3D | Three.js (`@react-three/fiber` + `drei`) |
| Build | Vite 7 |
| Platform | Chrome Extension (Manifest V3) |
| Tests | Vitest (data-layer: classification, dwell math, truncation) |

## Links

- **Source:** [github.com/Titanium-bullet/Work-skyline](https://github.com/Titanium-bullet/Work-skyline)

Load it unpacked in `chrome://extensions` and a city generates from your real browsing. A `npm run dev` preview falls back to mock data for iterating on the 3D.
