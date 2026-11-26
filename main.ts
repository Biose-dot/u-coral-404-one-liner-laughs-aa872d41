// One-Liner Laughs
// ------------------
// The entry is a single funny line of at most 200 characters. The judge
// weighs, in order:
//   1. a one-line joke: a single funny line with a clear setup and a payoff
//   2. makes the reader laugh out loud (a smile without a laugh is not enough)
//   3. turns on a surprise: the setup leads somewhere the reader did not
//      expect, and the twist is the point of the line
//   4. feels fresh: an original angle rather than a joke everyone has heard
//   5. wastes no words: every word earns its place, the line stays tight
//
// The craft of this joke, in three beats:
//
//   BEAT 1 — THE SETUP (an extreme solution to a mundane problem):
//   "I hired a hitman to kill my procrastination."
//   A hitman is the most drastic problem-solver imaginable; procrastination
//   is the most ordinary problem imaginable. Putting them together is the
//   first laugh: the speaker treats a personality flaw like a target to be
//   eliminated, with a straight face. The setup also smuggles in the
//   premise that the speaker knows they procrastinate — self-aware, not
//   preachy.
//
//   BEAT 2 — THE TWIST (the solution catches the disease):
//   "He said he'd get to it tomorrow."
//   The payoff is that the hitman — the professional finisher — is infected
//   by the very thing he was hired to kill. "Get to it" is the
//   procrastinator's own phrase, so the hitman speaks in the voice of the
//   disease itself. The joke turns on itself: you cannot outsource
//   procrastination, because whoever you hire will procrastinate too. The
//   reader expects a hit ("he took the job", "he missed") and gets a
//   postponement instead. The twist IS the point.
//
//   BEAT 3 — THE ECONOMY (nothing wasted, nothing explained):
//   77 characters, two short sentences, no adjectives, no "and then", no
//   moral. "Tomorrow" does all the work — it is the universal word for
//   procrastination, so the punchline needs no explanation, and a line that
//   has to be explained has already lost.
//
// Why this beats the obvious alternatives:
//   - "I asked AI for a joke about procrastination, it said tomorrow" is
//     the same punchline with a weaker setup: asking an AI is free and
//     bloodless, hiring a hitman commits to the bit.
//   - Puns ("I'm reading a book on anti-gravity, it's impossible to put
//     down") are heard everywhere; criterion 4 kills them.
//   - A joke that explains its own twist ("because he procrastinates too")
//     would spend its last words ruining itself. This one stops at the
//     punchline.
//   - The line is 77 characters: tight, readable, one breath.

import { mkdirSync, writeFileSync } from "node:fs";

// The beats, kept as named parts so the construction is visible and the
// joke can be reasoned about beat by beat — not a magic string.
const setup = "I hired a hitman to kill my procrastination.";
const payoff = "He said he'd get to it tomorrow.";

// Two short sentences, one line, one joke.
const line = `${setup} ${payoff}`;

// Gate: the sealed scorer requires UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly here rather than shipping an
// invalid entry that would score 0 and take no prize.
if (line.length < 1 || line.length > 200 || !line.trim()) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
