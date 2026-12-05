# Sum up 4 December's World News in One Image

[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![Rank](https://make.fun/badge/news-image-20261204/zsyZSY20031224/news-image-1204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![Reward](https://make.fun/badge/news-image-20261204/zsyZSY20031224/news-image-1204/reward.svg)](https://make.fun/bounty/news-image-20261204)

This is a make.fun entry for the bounty
[Sum up 4 December's world news in one image](https://make.fun/bounty/news-image-20261204):
one picture that tells a reader who missed the day what happened on
Friday 4 December 2026, around the world — **40 stories in one image**.

## The image

The picture is a 1024×1024 illustrated newspaper front page, headed
"THE WORLD IN ONE DAY — FRIDAY, 4 DECEMBER 2026", with the motto
"40 STORIES • ONE DAY". Everything in it is drawn from scratch with PIL
and DejaVu fonts — no photographs, no stock art, no copied map, and no
AI-generated garbled text, so every word stays crisp and legible.

### A hand-drawn world map

Across the top runs "WHERE IT HAPPENED", a world map I drew as
simplified continent shapes with ocean labels (Pacific, Atlantic,
Indian Ocean) and a dashed equator, with six numbered, colour-coded
pins for the main stories — 1 Sarov, 2 Papua, 3 Caracas, 4 Gaza,
5 Kyiv, 6 Beijing. Each story in the grid carries its pin's number
and colour, so the map threads straight into the stories below it.

### News writing, not captions

The page reads like a real front page: a masthead, a lead article on
the Sarov blast with a dateline, a byline and two columns of text, then
all 40 stories in a four-column grid, grouped by region, each with a
number, a dateline, a headline and the key fact. The grid uses larger
bold headlines, hairline column dividers, and a region name on the
first item of each region, so it scans cleanly even at small size.
Every fact comes from the day's reporting (AP, SCMP, Just Security's
Early Edition for 4 December 2026, Reuters, the WSB/AP world wire and
Open Chronicle). Nothing is invented.

## The 40 stories

**Europe (1–8):** 1. Sarov — blast kills five at the nuclear centre,
no radiation leak. 2. Kyiv — deadly strikes rock Kyiv; Russia summons
envoys over the fake transcript. 3. London/Paris — fake Macron-Burnham
transcript denounced. 4. Brussels — EU gives Ukraine €1.8bn for
defence. 5. NATO flank — Russia expands military sites. 6. Warsaw —
NATO air defence lacking, chief warns. 7. Europe — shadow-fleet
crackdown. 8. Sheffield — three charged over the Forgemasters plant.

**Asia (9–15):** 9. Papua — unrest leaves 62 dead, 11,111 displaced.
10. Beijing — Kim Jong-un heads home from a China state visit.
11. Manila — Philippine VP testifies at trial. 12. New Delhi — India
raises rates to 6%. 13. Sydney — city bakes at 39°C. 14. Sydney —
Woolworths data incident. 15. Paris — 'human zoo' remains go home.

**Middle East (16–21):** 16. Gaza — Gaza force 'within a month'. 17. Riyadh — Houthis strike a Saudi base; Syria's navy
chief killed. 18. Tehran — Iran hosts a Eurasian summit amid sanctions.
19. Beirut — Hezbollah backers block roads. 20. Jerusalem — Eisenkot
nears power. 21. Washington — Iran-linked hackers stole US inmate data.

**Americas (22–30):** 22. Caracas — González comes home after two
years in exile. 23. Washington — Senate grills Nvidia chief Jensen
Huang. 24. Washington — Trump signs 63 pardons. 25. Minnesota —
Democrats win their 260th House seat. 26. Washington — judge frees
Princeton student held by ICE. 27. California — storm kills at least
three. 28. Port-au-Prince — forces breach a gang stronghold.
29. Ottawa — Canada to miss climate goals. 30. Washington — Trump
denies a plan to sack Hegseth.

**Africa (31–35):** 31. Kinshasa — Congo Ebola outbreak: 12,550 cases,
6,209 deaths. 32. Khartoum — 19m face hunger in Sudan. 33. Congo —
rebel violence rages on. 34. Banjul — Gambia votes tomorrow.
35. Juba — South Sudan voter registration ends.

**World (36–40):** 36. Geneva — strongest El Niño on record to persist
into next year. 37. World — billionaires top 3,000. 38. New York — UN:
keep humans in control of all weapons. 39. Washington — ex-NASA man
stole a lunar rover wheel. 40. Taipei — Germany sends an envoy to
Taipei.

## How it works

`main.ts` (Node 22+, standard library only, no network) copies `entry.png`
to `/output/entry.png` — or to `$MAKEFUN_OUTPUT_DIR/entry.png` when that
variable is set, as the grader does locally. It runs twice and writes the
same bytes both times.

## Run it locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the entrypoint; copies `entry.png` to the output directory.
- `entry.png` — the image, 1024×1024 PNG, 224,788 bytes,
  sha256 `8491c26d3719adde3c83ab6781107ff52bd49c3d86b7c3666f370adfd1fc004a`.
- `LICENSE` — MIT.
