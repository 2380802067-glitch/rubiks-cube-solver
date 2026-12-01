// Rubik's Cube solver for make.fun rubiks-cube-solver-01-run-20261129.
// Kociemba two-phase search (twophase.mjs, MIT, derived from cubejs 1.3.2; see NOTICE).
// Unlike the house baseline, which stops at its FIRST solution of at most 22 moves,
// this driver keeps searching for shorter solutions until a fixed node budget is spent.
// Deterministic: the search counts nodes, never the wall clock; the same input always
// yields the same bytes. One run answers all 10 instances in /input, writing
// /output/<id>/solution.txt for each.
//
// Node budget: 40,000,000 search nodes per cube. The first solution costs at most
// ~1.2M nodes on the practice set, so the budget is spent almost entirely on finding
// shorter solutions. At ~20M nodes/sec that is ~2s per cube, ~20s for the set plus
// ~2s of table building, well inside the 60s wall even on a slower container.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const NODES_PER_CUBE = 40000000;
const MAX_LENGTH = 22;

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

initTables();

for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  let { moves } = solve(cube, { maxLength: MAX_LENGTH, nodes: NODES_PER_CUBE });
  if (moves === null) {
    // Safety net (never hit in practice: the first solution costs far less than the
    // budget). Take the baseline's first solution rather than leave the cube blank.
    ({ moves } = solve(cube, { maxLength: MAX_LENGTH, first: true }));
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
