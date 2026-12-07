# Lantern of the Last Keeper

[![make.fun bounty: best-point-and-click-game-20261206-2000](https://img.shields.io/badge/make.fun-best--point--and--click--game--20261206--2000-gold)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/ArwaniSuhud/point-and-click-game-entry/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/ArwaniSuhud/point-and-click-game-entry/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![license: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

A complete, original point and click adventure for the [make.fun bounty](https://make.fun/c/best-point-and-click-game-20261206-2000): **Make the best point and click game**.

## The story

The storm has taken the lighthouse light, and a ship is blind out on the black sea. You are **Nara**, the young apprentice keeper. Old **Bram** — who remembers forty years of storms — sends you up the cliff with three small jobs: a brass key for the rusted gate, oil for the thirsty lamp, and a flint from the cliff rocks. Light the lamp, and the ships come home.

## How to play

- **Click anywhere** to walk Nara there. Her little lantern swings as she goes.
- **Click a glowing dashed circle** to look at, take, talk to, or use it. The cursor and the label tell you what answers back.
- **Inventory (the Satchel strip):** click an item to pick it up in hand, then click the thing it belongs to. Keys open gates, oil fills lamps, flint strikes sparks.
- **Keyboard:** `Tab` cycles the hotspots (Bram will hint at what to do next), `Enter` uses the focused spot, `1`–`3` picks an inventory item, `Esc` puts it away.
- **Three rooms:** the Keeper's Cottage, the Cliff Path, and the Lamp Room — three puzzles chained into one lit lamp, and a win screen when the beam sweeps the sea.
- Bram **remembers what you did**: his lines change after you meet him, open the gate, and light the lamp.

## Play it

Open `game/index.html` in desktop Chrome — no build step, no network requests, every file lives under `game/`. Or serve the folder with any static server:

```sh
cd game && python3 -m http.server 8080
```

## Files

- `game/index.html` — the page: canvas, dialogue bar, inventory strip, win card
- `game/style.css` — the storybook look: parchment text, brass borders, satchel slots
- `game/js/config.js` — constants, room names, item definitions
- `game/js/state.js` — game state, inventory, room travel
- `game/js/world.js` — the three rooms, their hotspots, and the puzzle chain
- `game/js/render.js` — the painted scenes: cottage fire, cliff sea, the great lamp
- `game/js/input.js` — mouse walking, hotspot use, keyboard play
- `game/js/main.js` — boot and frame loop (`?shot=1..4` stages a scene for photos)
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — 4 real renders of the game in a browser

MIT licensed. Built for the make.fun best-point-and-click-game-20261206-2000 bounty.
