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

### One block per story

Below an enlarged lead story on the Sarov blast, all 40 stories sit
in a tidy block grid — 6 columns by 7 rows. Every story gets its own
square card: a region-colour top bar, its own pictogram on a 19×19
chip in its region colour, number and dateline, a bold headline and
the key fact. The last row holds stories 37–40 plus a wide black
REGION KEY card (coloured dots for Europe, Asia, Middle East,
Americas, Africa and World), and the footer repeats the region
ranges and the date. The grid reads at a glance even shrunk to
thumbnail size: masthead, date, lead headline and the coloured
block structure all stay recognisable.

### One pictogram per story

Every one of the 40 stories has its own small original pictogram,
drawn from scratch with PIL geometry (lines, ellipses, polygons —
no text inside the pictures, no external images): a starburst for
the Sarov blast, a rocket for the Kyiv strikes, a crossed-out
document for the fake transcript, stacked coins for the EU's
€1.8bn, a satellite for the military build-up, a radar sweep for
NATO air defence, a tanker for the shadow fleet, a factory for
the arms plant, a volcano for Papua, a train for Kim's return
home, scales for the VP trial, a percent sign for India's rate
rise, a sun for the Sydney heatwave, a database with a lightning
bolt for the Woolworths incident, a house for the 'human zoo'
remains coming home, an olive branch for Gaza, a flame for the
Houthi strike, mountains with a flag for the Eurasian summit,
a barricade for the Beirut roadblocks, a crown for Eisenkot,
a padlock for the hackers, a paper plane for González's return,
a microchip for the Nvidia hearing, a seal for the pardons, a
ballot box for the Democrats' 260th seat, an open padlock for
the freed student, a rain cloud for the California storm, a
cracked wall for the gang stronghold, a leaf for Canada's
climate goals, a shield for the defence chief, a spiky virus
for Ebola, an empty bowl for Sudan's hunger, crossed swords
for the Congo fighting, a ballot slip for Gambia's vote, a
calendar for South Sudan's registration, a sun over waves for
El Niño, a money bag for the billionaires, a peace sign for
the UN weapons vote, a moon and a wheel for the stolen lunar
rover wheel, and two flags for the Berlin envoy to Taipei.
Each pictogram sits on a 19×19 chip in its story's region
colour, so the chips double as the region colour-coding —
the page can be scanned by picture as well as by headline.

### News writing, not captions

The page reads like a real front page: a masthead, a lead article on
the Sarov blast with a dateline, a byline and two columns of text, then
all 40 stories as one block each in the grid, grouped by region and
numbered 01–40 in reading order. Each block gets a bold headline
(number, dateline, headline, up to two lines) and the key fact
(up to three lines), in type as large as the block allows, with its
own pictogram on a coloured region chip and a region-colour top bar —
so the page's structure and its six-region breadth still read even
shrunk to thumbnail size.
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

**Middle East (16–21):** 16. Gaza — Gaza force within a month. 17. Riyadh — Houthis strike a Saudi base; Syria's navy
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
- `entry.png` — the image, 1024×1024 PNG, 181,303 bytes,
  sha256 `9cc79e3f1e60da4e84e2138c98750a932847b8f079f03b2facf390c69ff6ee15`.
- `LICENSE` — MIT.
