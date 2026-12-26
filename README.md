# A Cat Secretly Running a Christmas Bakery

[![make.fun · u-kiencx-a-cat-secretly-running-a-christmas-bakery-6a7331bf](https://make.fun/badge/u-kiencx-a-cat-secretly-running-a-christmas-bakery-6a7331bf.svg)](https://make.fun/bounty/u-kiencx-a-cat-secretly-running-a-christmas-bakery-6a7331bf?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-a-cat-secretly-running-a-christmas-bakery-6a7331bf)
[![rank](https://make.fun/badge/u-kiencx-a-cat-secretly-running-a-christmas-bakery-6a7331bf/Chi1111111/makefun-cat-bakery-1226pm/rank.svg)](https://make.fun/bounty/u-kiencx-a-cat-secretly-running-a-christmas-bakery-6a7331bf/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-a-cat-secretly-running-a-christmas-bakery-6a7331bf)
[![reward](https://make.fun/badge/u-kiencx-a-cat-secretly-running-a-christmas-bakery-6a7331bf/Chi1111111/makefun-cat-bakery-1226pm/reward.svg)](https://make.fun/bounty/u-kiencx-a-cat-secretly-running-a-christmas-bakery-6a7331bf?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-a-cat-secretly-running-a-christmas-bakery-6a7331bf)

Competition: https://make.fun/bounty/u-kiencx-a-cat-secretly-running-a-christmas-bakery-6a7331bf

An image entry for the make.fun contest "A Cat Secretly Running a Christmas
Bakery": a cat quietly running a Christmas bakery, delivered as a single
1024x1024 JPEG (`entry.jpg`).

## Run

Requires Node.js (no dependencies to install).

```bash
node main.ts
```

This validates `entry.jpg` — JPEG start-of-image marker plus 1024x1024
dimensions read from the JPEG SOF segment — then copies it to
`output/entry.jpg` and prints a JSON summary (paths, format, dimensions,
byte size). It exits non-zero with a JSON error if the image is missing, not
a JPEG, or not 1024x1024.

To choose a different output directory:

```bash
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
