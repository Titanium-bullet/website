---
title: Ink Realm Go (墨境·山河弈)
date: 2026-07-28 21:00:00
cover: /img/covers/ink_go.jpg
tags:
  - React
  - WebAssembly
  - SVG
  - Game
categories:
  - Projects
---

> An ink-wash Go / Gomoku game where the rules layer and the imagery layer never touch — classical Go, painted as living ink.

Ink Realm Go is a web Go / Gomoku game whose visual language is Chinese ink-wash painting. The Go engine follows classical tradition faithfully (liberties, captures, ko, suicide prohibition, area scoring); layered on top is a visualization system that *translates the rules into ink imagery* — never altering the outcome, only amplifying perception.

<!-- more -->

## Highlights

- **Classical Go, intact** — liberties, captures, ko, ladders, area scoring.
- **GNU Go AI in WASM** — an inline WebAssembly build of [GNU Go], fully offline, no server.
- **Ink beasts** — great influence gathers into a "Mystic Tortoise"; a liberty shortage becomes a "Darting Fish"; every shape becomes living ink.
- **Four sky phases** — dawn, noon, dusk, night shift the light and breath of the board.
- **Cinematic verdicts** — capture bursts, ko rifts, vermilion seal stamps, ink-brush win lines.
- **Official Gomoku mode** — freestyle five-in-a-row on the same painted landscape.
- **Bilingual (zh / en)** i18n.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 + TypeScript 5.9 (strict) |
| Build | Vite 7 + vite-plugin-singlefile |
| AI | GNU Go (WASM, base64-inlined) |
| Rendering | Pure SVG board / stones / ink beasts |

## Links

- **Source:** [github.com/Titanium-bullet/Ink-Go](https://github.com/Titanium-bullet/Ink-Go)
- **Live demo:** [titanium-bullet.github.io/Ink-Go](https://titanium-bullet.github.io/Ink-Go/)

Built as a single inlined `index.html` — one file on GitHub Pages and you're playing a full game of Go against a real engine.

[GNU Go]: https://www.gnu.org/software/gnugo/
