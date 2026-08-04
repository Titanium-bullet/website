---
title: HyperGrid Chess
date: 2026-07-30 14:00:00
cover: /img/covers/hypergrid_chess.jpg
tags:
  - Next.js
  - React
  - WebAssembly
  - Game
categories:
  - Projects
---

> A neon cyberpunk chess hub — play AI powered by Stockfish-in-WASM, solve puzzles, fight in an in-browser arcade, and run a simulated bank.

HyperGrid Chess is a single-player meta-game platform built around a fully-featured chess client. Beyond the board it bundles a tactical puzzle academy, an arcade fighting game, a simulated banking economy, a cosmetics shop, and an achievement system — all wrapped in a neon UI and exported as a static site.

<!-- more -->

## Highlights

- **Five AI personalities** (~600 to 3000+ ELO) driven by **Stockfish 18 compiled to WASM**, running locally in a Web Worker — fully offline, zero server.
- **Puzzle Academy** — 30 tiered puzzles plus a boss-rush "Monster Trial" against SPECTRE.
- **Neon Versus arcade** — a fixed-timestep 60 FPS fighting game (GLITCH vs FORGE) with hitstop, screen shake, and synthesized audio.
- **Bank of Hypergrid** — a simulated finance layer: cards, loans, investments, insurance.
- **24 achievements** across 6 categories, each with Bronze / Silver / Gold tiers.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router, `output: 'export'`) |
| UI | React 19, Tailwind CSS 4 |
| Logic | TypeScript 5.7 (strict) |
| Engine | Stockfish 18 Lite (WASM, Web Worker) |
| Chess rules | chess.js |
| State | `localStorage` + custom event bus |

## Links

- **Source:** [github.com/Titanium-bullet/HyperGrid-Chess](https://github.com/Titanium-bullet/HyperGrid-Chess)

A static site deployed to GitHub Pages — every match, puzzle, and transaction is computed and persisted entirely client-side.
