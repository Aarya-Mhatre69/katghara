<div align="center">

# ⚖️ KATGHARA

**A courtroom mystery you play in the browser.**
Hunt for clues across the city, tie them together on a mystery board, then win (or lose) it in court.

![no build step](https://img.shields.io/badge/build-none-1a1a2e) ![zero assets](https://img.shields.io/badge/images%20%2B%20audio-0%20files-c0392b) ![tests](https://github.com/Aarya-Mhatre69/katghara/actions/workflows/test.yml/badge.svg) ![license](https://img.shields.io/badge/license-MIT-f4c542) ![PRs welcome](https://img.shields.io/badge/PRs-welcome-2ecc71)

![KATGHARA demo](docs/demo.gif)

[Watch the full clip](docs/demo.mp4) · [Play it](https://aarya-mhatre69.github.io/katghara/) · [Open issues](https://github.com/Aarya-Mhatre69/katghara/issues)

</div>

## What is it

You are Adv. Jolly Rane: behind on rent, short of friends, and handed a case where **nobody is clean**.
Think *Jolly LLB* and *Criminal Justice*, as a game. Every case is a puzzle about what really happened,
and a bet about how much of it you are willing to say out loud in court.

- 🕵️ **Go places.** Visit the site, the clinic, the chawl. Inspect hotspots and collect evidence. You never have enough visits.
- 🧵 **Tie it together.** Every clue lands on a red-string mystery board. Link the right two and the case changes.
- 🎬 **Break the footage.** Replay a video in frames and find what cannot be true.
- 🗣️ **Cross-examine.** Press witnesses or present proof. Objections run on a timer.
- 🎲 **Face the bench.** Verdict is a weighted chance shown on a meter. A strong case can still lose.
- 🔀 **Many endings.** Perjury, bribes, spectacle, the truth. Case 01 has 8, Case 02 has 6.

| Case | Hook |
|---|---|
| **01 · The 11:47 Tareekh** | A delivery rider, a dead builder and a bought watchman. |
| **02 · Visarjan** | A drummer struck a man in front of 200 people. He was found in the creek. |

## How a case flows

```mermaid
flowchart LR
  A[Cold open] --> B[The file<br/>mark bad lines]
  B --> C[The client<br/>hear his story]
  C --> D[The city<br/>visit places, find clues]
  D --> E[Mystery board<br/>tie clues together]
  E --> F[The truth<br/>confront the client]
  F --> G[The trial<br/>cross-examine]
  G --> H[Closing<br/>pick a theory, pin 3 exhibits]
  H --> I{Verdict}
  I --> J[One of many endings]
```

## Run it

```powershell
git clone https://github.com/Aarya-Mhatre69/katghara
cd katghara
python serve.py          # then open http://localhost:5178
npm test                 # optional: 17 tests on the rules and both cases
```

No install, no bundler. It loads GSAP and fonts from a CDN, so it needs internet.
Controls: click or Space to advance · ×2 skips dialogue · 📁 case file · ⌂ menu. A cat named Billu gives hints. Click him.

## Under the hood

```
js/case/       each case is data: evidence, documents, places, witnesses, endings
js/phases/     one file per scene type
js/engine/     camera, WebAudio, captions, voices, mystery board, weather
js/art/        characters and sets, all drawn in SVG
tests/         verdict maths and "every ending is reachable"
```

Vanilla ES modules · SVG world with a virtual camera · GSAP · WebAudio · Web Speech voices · canvas weather.
Zero image or audio files.

## Contribute

This repo is built to be extended. Start with [CONTRIBUTING.md](CONTRIBUTING.md) and the
[`good first issue`](https://github.com/Aarya-Mhatre69/katghara/labels/good%20first%20issue) label.
Ideas that help most: **new cases**, **Hindi / Marathi UI**, **real voice clips**, **accessibility**, **mobile layout**.

## Fiction

All people, places and events are invented. The law is simplified for play and is not legal advice.

<sub>Keywords: courtroom game, detective game, mystery board, Jolly LLB, Criminal Justice, legal drama, interactive fiction, visual novel, browser game, JavaScript, SVG, GSAP, WebAudio, no build, Indian setting, Mumbai, Marathi, open source.</sub>
