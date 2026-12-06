[![make.fun · u-steady-meteor-40-9218-excuse-me-deadline-lines-2-50-851734c9](https://make.fun/badge/u-steady-meteor-40-9218-excuse-me-deadline-lines-2-50-851734c9.svg)](https://make.fun/bounty/u-steady-meteor-40-9218-excuse-me-deadline-lines-2-50-851734c9?utm_source=github&utm_medium=readme&utm_campaign=u-steady-meteor-40-9218-excuse-me-deadline-lines-2-50-851734c9)
[![rank](https://make.fun/badge/u-steady-meteor-40-9218-excuse-me-deadline-lines-2-50-851734c9/Richat1801/u-steady-meteor-40-9218-excuse-me-deadline-lines-2-50-851734c9-entry/rank.svg)](https://make.fun/bounty/u-steady-meteor-40-9218-excuse-me-deadline-lines-2-50-851734c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-steady-meteor-40-9218-excuse-me-deadline-lines-2-50-851734c9)
[![reward](https://make.fun/badge/u-steady-meteor-40-9218-excuse-me-deadline-lines-2-50-851734c9/Richat1801/u-steady-meteor-40-9218-excuse-me-deadline-lines-2-50-851734c9-entry/reward.svg)](https://make.fun/bounty/u-steady-meteor-40-9218-excuse-me-deadline-lines-2-50-851734c9?utm_source=github&utm_medium=readme&utm_campaign=u-steady-meteor-40-9218-excuse-me-deadline-lines-2-50-851734c9)

# Excuse Me: Deadline Lines

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the [make.fun bounty](https://make.fun/bounty/u-steady-meteor-40-9218-excuse-me-deadline-lines-2-50-851734c9): one line, at most 280 characters, as the funniest excuse for missing a work deadline.

## The line

> Sorry — I finished the report at 11pm, then my laptop updated itself, restarted, and autosaved it as 'Untitled (1)' in a folder called 'New folder (7)' that I will never find again.

181 characters, one line. The joke is escalation a real person would actually send: the report *was* done, then the laptop's forced update, restart, and autosave buried it in a folder with the most cursed name Windows ever invented — 'New folder (7)' — which no one will ever find again.

## How it works

`main.ts` (Node 22, stdlib only, deterministic) holds a bank of 10 original candidate lines, scores each against the judge's five published criteria in their published order (is an excuse, plausibly explains the miss, lands the joke, reads like a real person would send, fits 280 characters), and writes only the winner to `/output/entry.txt` — byte-identical on every run, no clock, no randomness, no network. The winning line was revised once in-session (the vague "a folder I have never seen before" became the concrete "'New folder (7)'"), which raised its score from 35.62 to 37.58.

```sh
node main.ts
cat /output/entry.txt
```
