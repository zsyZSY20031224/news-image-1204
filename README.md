# Sum up 4 December's World News in One Image

[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![Rank](https://make.fun/badge/news-image-20261204/zsyZSY20031224/news-image-1204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![Reward](https://make.fun/badge/news-image-20261204/zsyZSY20031224/news-image-1204/reward.svg)](https://make.fun/bounty/news-image-20261204)

A make.fun entry for the bounty
[Sum up 4 December's world news in one image](https://make.fun/bounty/news-image-20261204).

## The image

A 1024×1024 newspaper front page, "THE WORLD IN ONE DAY — FRIDAY 4 DECEMBER 2026",
summing up Friday 4 December 2026 in nine stories, plus an "Also today" strip
with nine more items:

- **Lead — Russia:** blast kills 5 at the Sarov nuclear research centre; officials say no radiation leaked.
- **Indonesia:** Papua unrest — death toll 62, thousands displaced.
- **Venezuela:** Edmundo González returns from two years in exile.
- **Middle East:** a Gaza stabilisation force could enter within a month.
- **Climate:** the UN warns the strongest El Niño on record will persist into next year.
- **Ukraine:** deadly strikes rock Kyiv as Russia summons envoys over the fake Macron–Burnham transcript.
- **Asia:** Kim Jong-un returns home from a state visit to China; the Philippine VP testifies in her impeachment trial.
- **Also today:** the Kremlin's fake Macron–Burnham transcript denounced; the US Senate grills Nvidia chief Jensen Huang; India raises rates to 6%; Haiti forces breach a gang stronghold; a California storm kills 3; Sydney bakes at 39°C; Gambia votes tomorrow; Congo Ebola toll 6,209 dead; the EU gives Ukraine €1.8bn for defence.

The image was drawn programmatically (PIL, DejaVu fonts) so every word is crisp
and legible — no AI-generated garbled text.

## How it works

`main.ts` (Node 22+, stdlib only, no network) copies `entry.png` to
`/output/entry.png` — or to `$MAKEFUN_OUTPUT_DIR/entry.png` when that
variable is set, as the grader does locally. It runs twice and writes the
same bytes both times.

## Run it locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the entrypoint; copies `entry.png` to the output directory.
- `entry.png` — the image, 1024×1024 PNG, 110,224 bytes.
- `LICENSE` — MIT.
