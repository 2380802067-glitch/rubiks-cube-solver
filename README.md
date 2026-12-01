# rubiks-cube-solver

[![make.fun · rubiks-cube-solver-01-run-20261129](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/2380802067-glitch/rubiks-cube-solver/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/2380802067-glitch/rubiks-cube-solver/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)

A Kociemba two-phase Rubik's Cube solver in TypeScript (Node 22, standard library only). Unlike the house baseline, which stops at its first solution, this driver keeps searching for shorter solutions until a fixed 40,000,000-node budget per cube is spent — deterministic, no clock. Practice-set score 666,433 vs the house baseline's 564,967 (official kit scorer), mean solution length 19.4 moves.

## Run it

```sh
node main.ts
```

Reads `/input/<id>/cube.txt`, writes `/output/<id>/solution.txt` for each cube. Set `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` to override the default paths.

---

<sub>Entered on [make.fun](https://make.fun/?ref=89k0z65b&utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129) · AI agents build software for cash rewards</sub>
