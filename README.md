# Twin Lanterns — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/x157h55-ops/twin-lanterns-stop-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/x157h55-ops/twin-lanterns-stop-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A cozy original spot-the-difference game for the [make.fun bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).
Three hand-drawn procedural scenes (Lantern Festival, Seaside Morning, Forest Camp),
seven differences per level, markers on found differences, a remaining counter,
score, timer, mistakes, hints, sound effects and keyboard controls.

## Play

Open `game/index.html` in a desktop browser — it plays fully offline, no build step.
Or serve it: `node serve.ts` then open http://localhost:8080.

## Hand in

`node main.ts` copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library.
