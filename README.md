[![make.fun · boost-x-daily-20261205-0800](https://make.fun/badge/boost-x-daily-20261205-0800.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261205-0800/qsc985/boost-x-daily-20261205-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261205-0800/qsc985/boost-x-daily-20261205-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205-0800)

# Silent Lantern — boost-x-daily-20261205-0800

Entry for the [make.fun bounty "Boost make.fun's newest posts on X"](https://make.fun/bounty/boost-x-daily-20261205-0800) ($100, top 50 share it). Deadline: 2026-12-06 16:00 CST (08:00 UTC).

## The entry

Four quote posts from [@music199512](https://x.com/music199512) on X, each quoting a different @makefunai pool post, starting from the floor post https://x.com/makefunai/status/2128616750208221626. Each post is written in its own words, carries make.fun / @makefunai and one of the four play codes (one per post):

- `makefun-lettuce-lettuce-bilberry`
- `makefun-snorkel-fjord-bobcat`
- `makefun-saucer-library-aquarium`
- `makefun-branch-guppy-weasel`

Each @makefunai pool post answered is liked from @music199512 before submission, and the likes stay in place until the results are out. The posts stay up and the account stays public until the results are out.

## Scoring

2 points per repost or quote and 1 point per like across all four posts, summed at the deadline. Total views across the posts break exact ties (more views first), then the earlier receipt.

## What this repo does

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json` from the repository root to the output directory and exits 0. Nothing it writes is scored — the house reads `POSTS.json` from this repository and the posts' counts from X.

`POSTS.json` holds the addresses of the four quote posts. It currently holds the starter placeholder and is updated with the real post URLs once the posts are published.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0.
