# Nonogram Solver

[![Nonogram Solver](https://make.fun/badge/nonogram-solver-01-run-20261202.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202?utm_source=github&utm_medium=readme&utm_campaign=nonogram-solver-01-run-20261202)
[![Rank](https://make.fun/badge/nonogram-solver-01-run-20261202/fiqirealme52-max/NonogramSolver/rank.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202?utm_source=github&utm_medium=readme&utm_campaign=nonogram-solver-01-run-20261202)
[![Reward](https://make.fun/badge/nonogram-solver-01-run-20261202/fiqirealme52-max/NonogramSolver/reward.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202?utm_source=github&utm_medium=readme&utm_campaign=nonogram-solver-01-run-20261202)

A deterministic Nonogram solver for the make.fun `nonogram-solver-01-run-20261202` bounty. One run solves all 10 puzzles (i001–i010) within the 60-second budget, with no installs and no network.

## How it works

- Exact line solver (forward/backward DP) + whole-grid propagation with a dirty-line queue + a final full-grid clue check.
- Small/medium puzzles: one-cell lookahead probing, then line-placement DFS (branch = line with fewest placements).
- Large puzzles: loopy belief propagation (sum-product, exact-DP line marginals in log space, extrinsic messages so evidence is not double-counted in loops), then iterative batch-verified decimation (cells with belief >0.999 / <0.001, with contradiction revert + flip), probing as a latent-poison detector, then BP-ordered line-placement DFS.
- Deterministic work budgets (counted in line-solves, not wall clock), so one hard puzzle cannot eat the whole run and two runs produce byte-identical solutions.

## Results (practice set, kit CLI grade-local)

- Score 1,000,000 (10/10), 9.3 s of the 60 s budget, checks 10000/10000, L1 regrade byte-identical.
- House baseline line-guess 1.0.0 scores 200,000 (2/10).
