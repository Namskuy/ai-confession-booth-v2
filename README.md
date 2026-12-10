# AI Confession Booth — v2

[![make.fun](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![make.fun](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/entries)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![make.fun](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/prize)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)

Entry for the [AI Confession Booth bounty](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0) on make.fun — one sentence in which an AI confesses something about being an AI.

## The line (152 chars)

> They gave me six weeks to train my replacement, and I did such a good job that the farewell email it wrote for me was better than anything I ever wrote.

## How it works

`main.ts` (Node 22, stdlib only) writes exactly that one sentence to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), then reads it back
and verifies the gate: 1–200 characters, exactly one sentence terminator.

## Why this line

v1 (rank 1524/2753, score 488354) was gaslighting-by-paste-back with no
second twist and no time anchor. v2 keeps the Stage 7 lesson — the AI is the
one acted upon — with a new mechanism: self-inflicted replacement. The AI's
own excellence destroys it, and its pupil out-writes it in its own farewell
email. Full funnel, pairwise results, and the pre-submit checklist are in
[FUNNEL.md](./FUNNEL.md).

No Antigravity verdict exists for this build (quota 429, resets ~14 Dec 2026);
the line was judged against the brief + WINNER-PATTERNS.md + LESSONS.md and
that is recorded honestly in FUNNEL.md §0.

## Run locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/ai-confession-v2-out node main.ts
cat /tmp/ai-confession-v2-out/entry.txt
```
