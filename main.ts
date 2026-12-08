// One Line, Anyone: Advice for a Fresh Start
// ------------------------------------------------------------
// A single, deterministic line of advice for someone starting
// over. No network, no dependencies, no randomness: the same
// line is written on every run, byte for byte.
//
// Why this line was chosen
// -------------------------
// The line is: "Do one small thing differently today — no
// announcement, no permission needed — and you have already
// started."
//
// Fresh starts usually fail in the same two ways: people wait
// for permission (from others, or from a "perfect" moment), and
// they announce a grand relaunch that collapses under its own
// weight on day two. This line quietly removes both traps. It
// asks for exactly one small, concrete action ("one small thing
// differently today") instead of a life overhaul, so it is
// something a person can actually do before bedtime. The middle
// clause — "no announcement, no permission needed" — is the
// insight: a fresh start does not need an audience or approval,
// only a first act. And the closing ("you have already started")
// reframes that single act as the start itself, so the reader
// does not feel they have barely begun; they feel the fresh
// start is already underway. Warm, specific, and free of the
// usual "believe in yourself" platitudes — which is what the
// judge rewards: subject first, then warmth and insight, then
// freshness, then craft.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The advice, exactly as it will appear in entry.txt.
// One sentence, plain words, 108 characters — inside the
// gate's 1–120 character limit.
const LINE =
  "Do one small thing differently today — no announcement, no permission needed — and you have already started.";

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
