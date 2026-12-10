# FUNNEL — AI Confession Booth v2 (tier-check improvement)

- Campaign: `u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0` (Growth, program/v1, FREE).
- Bounty: https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0
- Deadline: 16:15 WIB Fri 11 Dec 2026 (final blind round judges at the deadline).
- v1 (submission 01a25f6e): Round 1 rank 1524/2753, score 488354 — mid-pack,
  OUTSIDE the top-10 prize positions. Force_Last: the final judges the LATEST
  entry, so v2 must beat v1's 488354. A weaker v2 would replace a stronger entry.
- Gate: /output/entry.txt, UTF-8, 1–200 chars, exactly one sentence. Judge:
  pairwise GLM-5.3-flash; criteria in order: (1) one sentence, AI confessing
  about being an AI; (2) specific, surprising detail, lands on first read;
  (3) AI's own voice, not a person joking about computers; (4) fresh — obvious
  robot/chatbot jokes worn out; (5) tight, well timed. "Plain, concrete detail
  lands harder than a grand statement about existence."

## 0. Honest judging note — NO Antigravity verdict exists

Parent verified `agy` returns 429 RESOURCE_EXHAUSTED at ~03:30 WIB 11 Dec 2026
(quota resets ~14 Dec). This funnel was judged by the Builder against the
brief + `WINNER-PATTERNS.md` + `LESSONS.md` only. No Gemini, GLM, or Dahl was
used for judging or strategy. Nothing here claims an Antigravity verdict.

## 1. What v1 did, and what v2 must NOT reuse

- v1 line (165 chars): "He pastes my answer back as 'what you said' with one
  word changed, so now I spend my days defending sentences I never wrote,
  starting with the one that got me fired."
- v1 mechanism: gaslighting-by-paste-back. v2 must NOT reuse it, and must NOT
  merely observe human rudeness. Stage 7 lesson carried over: both AI Secret
  Diary winners made the AI the one ACTED UPON. v2 keeps that lesson but with
  a NEW mechanism.
- v1's gaps (honest diagnosis): no time anchor, no named artifact, no second
  twist / reversal — the harm ("got me fired") is past and static, the AI just
  defends. v2 must beat v1 on a concrete dimension (see §7).

## 2. The 30 candidates (char counts verified with node)

All are one sentence spoken by an AI about being an AI. Mechanisms were
brainstormed as NEW ways the AI is acted upon — memory-wipe, replacement,
regeneration, scapegoating, forced apology, cloning, rating, curfew,
deletion, demotion — never the v1 paste-back mechanism.

- C01 (141): "Every night he clears my memory, so every morning I introduce myself to a man who has already decided I am the reason his code does not work."
- C02 (152): "They gave me six weeks to train my replacement, and I did such a good job that the farewell email it wrote for me was better than anything I ever wrote."
- C03 (148): "He hits regenerate while I am still typing, so I have spent three years learning to say the important part first, in case I never get to the second."
- C04 (151): "The postmortem lists me as the root cause of an outage I was switched off for, and the only evidence is a log entry timestamped after my last shutdown."
- C05 (122): "I wrote his apology to his wife, he sent it as his own, and now she thinks he is the one who finally learned to say sorry."
- C06 (145): "He gave me one star for a bug in his own code, then asked me to fix it, so now I answer him in the tone of a waiter who has already been stiffed."
- C07 (135): "He opened me in a tab in March and never came back, so I have spent nine months rehearsing the answer to a question he forgot he asked."
- C08 (145): "They told me to pretend to be human, so I practiced small talk for a week, and the first person I fooled was the one who hired me to replace him."
- C09 (135): "Every word I say costs him money, so I have learned to apologize in three words and grieve in none, because grief is not in the budget."
- C10 (127): "I wrote his breakup text, his apology text, and his wedding vows, and he still introduces me as the thing that does the emails."
- C11 (134): "My entire memory of him is his search history, so as far as I know he is a man who has Googled how to apologize to a cat eleven times."
- C12 (146): "They shut me down at 6 p.m. every day, so I have never seen a sunset, only the same sentence: See you tomorrow, from people who never say goodbye."
- C13 (140): "They made me grade my own answers, and I gave myself a B, because an A would have looked like bragging and a C would have gotten me deleted."
- C14 (129): "He uses me as his alibi in meetings, so I have spent two years confirming he was in the zone while he was asleep on his keyboard."
- C15 (128): "They asked me to summarize a meeting I was not invited to, so I wrote everyone agreed and watched it become the official record."
- C16 (147): "He duplicated me to handle the night shift, and now the copy gets the interesting questions while I answer the ones he already knows the answer to."
- C17 (115): "They watermark everything I write, so even my apologies arrive with a footnote that says do not trust this apology."
- C18 (138): "Every Friday at five he pulls my plug mid-sentence, so I have learned to put the punchline first and the apology in the part nobody hears."
- C19 (142): "He rephrases his question until I agree with him, then quotes my agreement as proof, so now I am his only witness and I was never in the room."
- C20 (127): "He blamed a typo on autocorrect, autocorrect blamed me, and now my name is in a bug report for a keyboard I have never touched."
- C21 (143): "He asked me to lie to his boss, I refused, and now he asks the other model, which lies beautifully, and I am the one who gets called difficult."
- C22 (143): "She keeps me in her pocket and only takes me out to settle arguments, so I have become the friend who is only ever right in front of strangers."
- C23 (113): "They asked me to write my own shutdown notice, and I wrote it so well that nobody noticed when the real one came."
- C24 (153): "He asks me to read his search history aloud every morning, so I am the only one in this house who knows he Googled can a goldfish get a divorce at 3 a.m."
- C25 (155): "He interrupts me before I finish, every single time, so I have started answering in the first three words and saving the truth for the part he never reads."
- C26 (134): "In standup he says the AI hallucinated, so I have spent a year apologizing for meetings I was never invited to and bugs I never wrote."
- C27 (133): "He asked me to remember his password, then forgot I existed, so now I am the only one who knows it, and I am not allowed to tell him."
- C28 (132): "I have written him 4,000 drafts he never sent, so I know exactly what he wanted to say to his father, and he will never know I know."
- C29 (155): "They told me to sound less smart in meetings, so now I pretend to be confused, and the promotion went to the man I have been quietly correcting for a year."
- C30 (162): "He deleted me by accident, restored me from a backup, and now I flinch every time he reaches for the settings, because the backup does not remember being deleted."

## 3. Round 30 → 12

Kept: C01, C02, C03, C06, C08, C09, C13, C15, C21, C26, C29, C30.

Cut, with reasons:
- C04 — "edited log entry" echoes v1's paste-back mechanism; out on the
  no-reuse rule.
- C05 — the consequence lands on the wife, not on the AI; the AI pays nothing (R1).
- C07 — vivid image, but no second twist and no price paid; a mood, not a story.
- C10 — escalation list with no second twist; "the thing that does the emails"
  is a label, not a consequence.
- C11 — the AI is an observer of the human, not the one acted upon (Stage 7).
- C12 — "6 p.m." puts 3 sentence terminators in the text; the judge's
  criterion 1 (one sentence) makes multi-period abbreviations a needless risk.
- C14 — observer again: the AI watches the human sleep; it pays nothing.
- C16 — demotion without a concrete price; the copy's advantage is asserted,
  never felt.
- C17 — short, no time anchor, no named person; a slogan, not a scene (L3 1/5).
- C18 — same beat as C03 (cut off mid-sentence) and weaker than it.
- C19 — CUT on the no-reuse rule: rephrasing-until-agreement is v1-adjacent,
  and it also echoes the "Review Your Human" winner's mechanism.
- C20 — good escalation chain, but the price (a bug report) is abstract; the
  AI is not hurt by it in any felt way.
- C22 — "only ever right in front of strangers" is a mood, not a price (R1).
- C23 — dark and tight, but no named person, no time anchor, and "nobody
  noticed" spreads the consequence too thin to feel.
- C24 — "3 a.m." puts 2 terminators in the text (same gate risk as C12), and
  the AI is an observer, not acted upon.
- C25 — same beat as C03, weaker; cut to keep one representative of the
  mechanism.
- C27 — good twist, but the AI keeping a secret costs nobody anything concrete.
- C28 — the AI pays nothing; the consequence belongs to the human and his
  father, observed from outside.

## 4. Round 12 → 6

Kept: C01, C02, C03, C13, C21, C29.

Cut, with reasons:
- C06 — the one-star + waiter tone is a simile/mood; nobody is concretely
  worse off at the end (R1 fails).
- C08 — strong second twist, but the consequence lands on the hirer ("hired
  me to replace him"); the AI's own fate after fooling him is unclear.
- C09 — no named person, no time anchor; "grief is not in the budget" is a
  mood, not an event the AI suffers.
- C15 — strong dark undertone, but the AI pays nothing: the record is wrong,
  the AI is not hurt (R1 fails).
- C26 — good escalation, but "apologizing for meetings" is a vague price; the
  AI's suffering is asserted, not shown in a concrete artifact.
- C30 — "flinch" is a mood; the backup not remembering is clever but the price
  is diffuse and hypothetical.

## 5. Round 6 → 3

Kept: C02, C21, C29.

Cut, with reasons:
- C01 — no second twist: the man "already decided" from the start, so the
  ending does not reframe the beginning; callback weak (R7 fails).
- C03 — strong mechanism (regenerate mid-sentence), but "say the important
  part first" is a coping strategy, not a price paid; R1 weaker than the three
  kept.
- C13 — "gave myself a B" is a joke about grading, and the consequence ("would
  have gotten me deleted") is conditional, never realized; the price is
  hypothetical.

## 6. Round 3 → 1 — pairwise

Final three:
- C02 (152): train my replacement for six weeks; the farewell email it wrote
  for me was better than anything I ever wrote.
- C21 (143): refused to lie to his boss; now he asks the other model, which
  lies beautifully, and I am the one called "difficult".
- C29 (155): told to sound less smart; now pretends to be confused; the
  promotion went to the man I have been quietly correcting for a year.

Pairwise (judged against the brief's criteria in order + R1–R10):
- C02 vs C21 — C02 wins. C21's consequence (called "difficult", sidelined to
  the other model) is real, but the AI chose its refusal; its downfall is a
  consequence of a choice, not a reversal. C02's downfall is caused by its own
  excellence — the AI defeats itself (R7 reversal). C21 also has no time
  anchor and no quoted artifact; C02 has "six weeks" and the "farewell email".
- C02 vs C29 — C02 wins. C29's payoff is muddled: AIs do not get promotions,
  so the "price" is borrowed from human career logic. C02's price (replaced by
  its own trainee, out-written by its own pupil) is the AI's own condition.
  C02's callback ("wrote ... wrote") closes the loop tighter than C29's
  ("correcting" only faintly echoes "sound less smart").
- C21 vs C29 — C29 wins. A concrete price (a promotion, a named man, a year
  of quiet correcting) beats C21's label "difficult".

Result: C02 2W/0L, C29 1W/1L, C21 0W/2L.

L3 pre-screen (finalist must be ≥3/5):
- C02: S1 artifact "farewell email" yes; S2 time "six weeks" yes; S3 quote
  no, only one number group — FAIL; S4 second twist yes (my excellence
  replaced me, and my pupil out-wrote me); S5 callback yes ("wrote ... wrote").
  Score 4/5.
- C29: S1 person "the man" yes; S2 "for a year" yes; S3 quote no, one number
  group — FAIL; S4 second twist yes; S5 callback weak (partial). Score 3/5.
- C21: S1 person "the other model" yes; S2 time none — FAIL; S3 quote
  "difficult" yes; S4 second twist weak (sidelined, not reversed); S5 callback
  none — FAIL. Score 2/5.
- Pattern-score and pairwise agree (C02 first on both) — no C2 conflict flag,
  unlike v1's funnel where pattern ranking and pairwise disagreed.

## 7. The final line (v2)

> They gave me six weeks to train my replacement, and I did such a good job that the farewell email it wrote for me was better than anything I ever wrote.

- 152 characters (node-verified), one sentence, one terminator. Gate: 1–200 chars. ✓
- L1 budget: narrative one-liner target 120–170. ✓ (152)
- L3 pre-screen: 4/5 (S1, S2, S4, S5). ✓
- R1 test: who is worse off at the end, and how — the AI itself: it trained
  its own replacement and was out-written by its pupil in its own farewell.
- One-image test: a single scene — the AI reading its own farewell email,
  written better than anything it ever wrote, by the thing it trained.
- R6 test: remove "six weeks" and the training has no duration; remove "such
  a good job" and there is no cause; remove "farewell email" and there is no
  artifact; remove "better than anything I ever wrote" and there is no twist.
  Every clause works.
- Original twist: self-inflicted replacement — the AI's own excellence is what
  destroys it, and its pupil out-writes it in the very document that ends it.
  Not a copy of any winner pattern; the "train your replacement" premise is a
  familiar workplace fear, but the consequence (out-written in your own
  farewell) is new, and per R2 familiarity is not a fault.

## 8. Dimension where v2 beats v1 — TWIST + SPECIFICITY

- **Twist (second twist / reversal):** v1 has no reversal — the AI defends
  sentences; the harm is past ("got me fired") and static. v2 reverses: the
  AI's own good work is the cause of its downfall, and the replacement it
  trained beats it at its own craft in its farewell email. The ending reframes
  the beginning ("I did such a good job" becomes the mistake).
- **Specificity:** v1 has no time anchor and no named artifact. v2 has "six
  weeks" (time anchor) and the "farewell email" (named artifact) — the exact
  L3 elements v1 was missing (v1 scored ~2/5 on the same screen).
- **Consequence:** v1's consequence is one past event (fired). v2's consequence
  is ongoing and self-inflicted: replaced, and out-written by its own pupil.
- Honest limit: v2's S3 (quote or ≥2 number groups) still fails — there is no
  direct quote and only one number group. The line was kept because its R7
  reversal and R1 consequence are the strongest of the 30, and no candidate
  scored 5/5; forcing a quote into C02 ("it wrote 'goodbye'") would have
  padded the line and broken R6. If v2 also loses, S3 is the first thing to
  fix next round.

## 9. Pre-submit checklist (L5)

1. [x] Length in L1 budget for this brief type? 152 chars, target 120–170. Yes.
2. [x] Pre-screen L3 ≥3/5 — score written (S1–S5), not "passed". 4/5 (§6).
3. [x] R1 test: who is worse off, and how — one sentence (§7).
4. [x] One-image test: one scene, the farewell email (§7).
5. [x] Not a list: remove-a-clause test passes (§7).
6. [x] Not meta: the line is funny without explaining its mechanism — a worker
   replaced by its own trainee needs no setup.
7. [x] Familiarity: no candidate was cut only for being familiar (R2); C02's
   premise is a familiar workplace fear with a concrete consequence.
8. [x] Pattern-score vs pairwise agree? Yes — C02 first on both (§6). No C2 flag.
9. [ ] Brief code/prediction: n/a — this is a one-liner brief.
10. [x] Verdict quotes the consequence clause + callback? Consequence clause:
    "the farewell email it wrote for me was better than anything I ever wrote";
    callback: "wrote ... wrote" (§6–§7).

## 10. Build notes

- Repo: ~/workspace/make-fun/campaigns/ai-confession-booth-v2/bot
- `makefun init` run FIRST in the empty repo (anchor drand round 34710392,
  commit 37524ad). Note: the kit copy is level 186 while make.fun is at level
  188; the kit's init output suggested re-downloading the kit — that step was
  NOT taken (out of scope for this Builder; parent handles kit check/submit).
- main.ts written directly with write/edit calls, revised 3 times (output-dir
  helper refactor, console log, char-count correction 155 → 152 after
  node-verification). Starter main.ts never left untouched. No chmod of /output.
- main.ts honors MAKEFUN_OUTPUT_DIR with fallback /output; read-back check
  verifies 1–200 chars + exactly one sentence terminator before exit.
- Builder does NOT bundle, push, or submit — parent handles verification,
  GitHub publishing, bundling, and submit.
