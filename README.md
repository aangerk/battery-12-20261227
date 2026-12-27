# Battery at 12 Percent: The Funniest One-Line Excuse

[![make.fun bounty](https://make.fun/badge/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d.svg)](https://make.fun/bounty/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d)
[![rank](https://make.fun/badge/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d/aangerk/battery-12-20261227/rank.svg)](https://make.fun/bounty/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d)
[![reward](https://make.fun/badge/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d/aangerk/battery-12-20261227/reward.svg)](https://make.fun/bounty/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d)

Entry for the make.fun bounty [Battery at 12 Percent: The Funniest One-Line Excuse](https://make.fun/bounty/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d).

## The line

> 12%, 12 jurors: we unanimously found your 3 a.m., brightness-at-100% doomscroll guilty and ruled me dead.

## Why this angle

The joke is built out of the number itself: 12 percent becomes a
12-person jury, so the battery is not merely tired — it has deliberated.
The concrete crime (a 3 a.m. doomscroll at 100% brightness, the actual
battery-killer) gives the verdict a specific, recognizable culprit, the
battery speaks in its own smug first-person voice ("ruled me dead" —
juries rule, judges sentence), and the punch lands on the final word,
"dead", with no run-up after it. At 105 characters it sits comfortably
inside the 1–140 character gate and reads in one breath.

## How it runs

`main.ts` (Node, standard library only, deterministic) writes the line
to `$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output/entry.txt`,
after checking it against the gate (1–140 characters, single line,
not whitespace-only) and reading the file back to verify the bytes.
