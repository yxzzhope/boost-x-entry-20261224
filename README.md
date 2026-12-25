# Boost X Entry 20261224

[![make.fun · boost-x-daily-20261224-2000](https://make.fun/badge/boost-x-daily-20261224-2000.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261224-2000/yxzzhope/boost-x-entry-20261224/rank.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261224-2000/yxzzhope/boost-x-entry-20261224/reward.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000)

Validates 1-4 X post URLs from `POSTS.json` and copies the result to the output directory.

## Run

Set `MAKEFUN_BOT_DIR` to the directory containing `POSTS.json` and `MAKEFUN_OUTPUT_DIR` to the output directory, then run `main.ts` with Node's TypeScript support or a TypeScript runner:

```bash
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=./out node main.ts
```

`POSTS.json` must contain 1-4 unique URLs matching `https://x.com/yyxzzhope/status/<digits>`, either as a top-level array or as `{ "posts": [...] }`.

On success, the program copies `POSTS.json` to `MAKEFUN_OUTPUT_DIR`, writes `summary.json` there, and exits with code 0.
