# News-image 20261205 — Saturday 5 December 2026

[![news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/icapt/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/icapt/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

Sum up 5 December's world news in one image: **45 stories · 27 regions · 17 fields** — Fujian tunnel fire, Kaniv dam, Hormuz claimed 5 / confirmed 3.

A world-map front page: 5 numbered pins for the day's verified events, a Hormuz callout (CLAIMED 5 / CONFIRMED 3), consequence colour codes (red = lives & security, blue = livelihoods, green = people & planet), and an ALSO TODAY column carrying the rest of the day.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies the checked `entry.png` beside it to `/output/entry.png`, verifying the PNG gate limits (at most 1 MiB, at most 1024×1024) before it writes. The image is drawn deterministically in-session (PIL, no network, no timestamps, no randomness); two runs produce byte-identical output.

## Verification

- Determinism: 2× PIL + 2× Node 22 runs byte-identical (sha256 `fabb8f3f9613290df88c264c80d356815eb26c39620fa0b3c49b7fc4677820d9`).
- Pre-test (GLM-5.3-Flash, frozen judge prompt, 10 calls both orders vs the 4 Dec entry): **8/10 wins, mean margin +1.20** — gate PASS (≥7/10 wins and mean ≥ +1.0).
- All 45 stories are 5 December 2026 news, verified against their sources (date + source; unverifiable items cut). See `story-list-v4-2.md` for the number ledger.
