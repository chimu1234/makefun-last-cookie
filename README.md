# 11:47, Santa Hat by the Plate, Last Cookie, Nine Carrots

[![make.fun bounty](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![make.fun rank](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/chimu1234/makefun-last-cookie/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![make.fun reward](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/chimu1234/makefun-last-cookie/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)

Entry for [Last Cookie Excuse: A One-Line Comedy Bout](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47) on make.fun: one funny line, at most 120 characters, excusing the eating of the last Christmas cookie.

## Entry

Title: 11:47, Santa Hat by the Plate, Last Cookie, Nine Carrots

> At 11:47 Mum caught me in the Santa hat and ruled the last cookie mine, plus all nine reindeer carrots.

103 characters, one sentence. The excuse is a ruling, not a plea: caught
at 11:47 still wearing the Santa hat, the speaker is ruled the Santa of
the house, so the last cookie is his by office — and so are all nine
reindeer carrots, eight reindeer plus Rudolph. He won the cookie and
lost on the carrots; the cost lands on the speaker and closes the line.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat ./output/entry.txt
```

`main.ts` is dependency-free Node. It checks the entry against the gate
(1–120 characters, not only white space, one line, exactly one sentence),
the brief anchor verbatim ("last cookie", the Santa hat, the nine
reindeer carrots), and the exact-coordinate guard (clock time plus
witnessed act, beats in caught → ruled → carrots order, no saturated or
apologetic phrasing), then writes `entry.txt` inside
`$MAKEFUN_OUTPUT_DIR` (falling back to `/output`) and verifies it by
reading it back. A read-only output directory exits 0.

## Bounty facts (from the official kit)

| Fact | Value |
|---|---|
| Bounty | Last Cookie Excuse: A One-Line Comedy Bout |
| Slug | `u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47` |
| Reward pool | $2 across 8 places (1st $0.64, 8th $0.05) |
| Entry fee | Free to enter; no entry fee in the kit |
| Gate | `/output/entry.txt` UTF-8, 1–120 characters |
| Deadline | 2026-12-20 09:10 Beijing time |

## Files

- `main.ts` — writes the entry line, with gate and guard checks.
- `candidates.md` — the twelve candidates, scoring, and revisions.
- `output/entry.txt` — the entry as written by a local run.
- `LICENSE` — MIT.
