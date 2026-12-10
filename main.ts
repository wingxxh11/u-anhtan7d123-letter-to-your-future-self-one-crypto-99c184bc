// Letter to Your Future Self: One Crypto Lesson — final-window
// staged candidate (lane 1916, stage-only; parent ships only if
// the counted R2 publishes rank > 500 or score < 571848).
// Bounty: u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc
// R1 incumbent: 417/2463, score 601848 (break-even, abstract).
// Counted R2: 01a25f0e-5c56-75f1-bdd8-25276f16c2a9 (break-even,
// rendered; final-picked, judging). Entries close
// 2026-12-11T00:10:00Z. Gate: /output/entry.txt UTF-8, 1-500
// chars, not whitespace-only.
//
// Judge (kit RULES.txt, verbatim order):
//   C1 is a letter from the writer to their own future self about
//      a crypto lesson, not an essay, a list of tips or a note
//      aimed at nobody.
//   C2 clarity: what happened, what the lesson was, and what the
//      writer now does differently all come through on one
//      reading, in plain, well-ordered sentences.
//   C3 originality: the lesson comes from something specific and
//      particular rather than a stock warning about volatility
//      or a slogan about never investing more than you can
//      afford to lose.
//   C4 emotional impact: the letter sounds like a real person
//      being honest with someone they care about, with warmth,
//      regret or hope that a reader feels.
//   C5 craft of the letter form: an address to the future self,
//      the memory itself, and a closing that lands, held
//      together as one short piece rather than a fragment.
//
// Honest gate-time re-cap of the counted R2: [3,3,3,3,3].
// Proven winning criteria to preserve (Cerita rule): C1 letter
// form (address, memory, actor sign-off), C2 plain three-beat
// order with a crisp now-rule, C5 landing closing. R2's costs
// are the missed spring double and the lost year; its
// particulars are six (eleven months; red lights; sister's
// wedding; minute-long green flash; doubled that spring; a
// year spent waiting). A challenger therefore cannot win on a
// first difference (no criterion sits below 3); it must change
// mechanism family and win the tournament on specificity /
// consequence margin with zero losses (Exp-053 clauses (a)+(c)).
//
// This candidate changes family: leverage liquidation on a
// transient wick — absent from the saturated families recorded
// at R1 entry (2/3 a.m. panic sale, sold-at-bottom, seed
// phrase, March 2020, borrowed confidence, position size,
// convenience-is-not-custody, price-checking) and from both
// the R1 and counted-R2 break-even joint.
//
// Cycle 1 (this commit): liquidation frame drafted — wick,
// lunch recovery, spot-only now-rule, actor sign-off. Gate
// read: C4 still thin (rueful wit, no stated money cost, no
// warmth toward the future self) and particulars only three,
// so the tournament margin vs R2 is not yet decisive.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Dear future me, I was liquidated while making coffee. My leveraged long died on a wick that had fully recovered by lunch — the market agreed with me by noon and buried me at breakfast. Leverage turned being right eventually into being wrong first. Now I hold spot only, sized so a bad week cannot evict me, and I let time, not borrowed money, do the waiting. — Me, unleveraged and awake";

if (entry.length < 1 || entry.length > 500 || entry.trim().length === 0) {
  throw new Error("entry violates the 1-500 char letter gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
