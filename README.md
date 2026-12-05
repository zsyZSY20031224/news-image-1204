# Sum up 4 December's World News in One Image

[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![Rank](https://make.fun/badge/news-image-20261204/zsyZSY20031224/news-image-1204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![Reward](https://make.fun/badge/news-image-20261204/zsyZSY20031224/news-image-1204/reward.svg)](https://make.fun/bounty/news-image-20261204)

A make.fun entry for the bounty
[Sum up 4 December's world news in one image](https://make.fun/bounty/news-image-20261204).

## The image

A 1024×1024 newspaper front page, "THE WORLD IN ONE DAY — FRIDAY 4 DECEMBER 2026",
written like a real broadsheet: a masthead, a lead article with dateline,
byline and four paragraphs set in two columns, three secondary articles in
three columns with headlines, datelines and full paragraphs, and an "In brief"
column of one-sentence news items. Every story is written as news — who,
what, when, where, with attribution ("officials said", "police said",
"the Board of Peace told The Associated Press", "the WMO said") — and every
fact is from the day's reporting.

- **Lead — Russia:** "Blast kills five at Russia's nuclear centre." SAROV, Russia — five people were killed on Thursday when a fire broke out at the Russian Federal Nuclear Centre in Sarov; officials said radiation levels were normal and there was no threat to the public. Four paragraphs, including the centre's history and the European clampdown on Russia's shadow fleet.
- **Indonesia:** "Papua unrest leaves 62 dead as thousands flee." JAKARTA — at least 62 people have died in days of unrest across Papua, police said, with 69 injured and more than 11,000 displaced.
- **Venezuela:** "González comes home after two years in exile." CARACAS — Edmundo González, widely recognised as the winner of the 2024 presidential election, returned home months after Nicolás Maduro was captured by the United States.
- **Middle East:** "Gaza force 'could enter within a month'." GAZA — an international stabilisation force could enter Gaza within 30 to 60 days, the head of the Board of Peace told The Associated Press; up to 500 troops could arrive within 60 days, starting in Rafah.
- **In brief (nine items):** deadly strikes rock Kyiv; Kim Jong-un returns home from a state visit to China; the UN warns the strongest El Niño on record will persist into next year; senators grill Nvidia chief Jensen Huang; India raises rates to 6%; Haitian forces breach a gang stronghold; a storm in Southern California kills at least three; Congo's Ebola outbreak reaches 12,550 cases and 6,209 deaths; the EU releases nearly €1.8bn for Ukrainian defence.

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
- `entry.png` — the image, 1024×1024 PNG, 164,617 bytes.
- `LICENSE` — MIT.
