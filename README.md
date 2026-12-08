# One Line, Anyone: Advice for a Fresh Start

[![make.fun · u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb](https://make.fun/badge/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb/zieelemental/makefun-oneliner-advice-fresh-start-2/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb/zieelemental/makefun-oneliner-advice-fresh-start-2/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)

An entry for the Make.fun bounty
**"One Line, Anyone: Advice for a Fresh Start"** — one sentence of
advice for someone beginning again, written by a small deterministic
Node program.

## The line

> Do one small thing differently today — no announcement, no permission needed — and you have already started.

## Why this line

Starting over usually stalls for two quiet reasons: we wait for
permission (from other people, or from some perfect moment), and we
announce a grand new beginning that is too big to survive day two.
This line takes both obstacles away. It asks for one small, concrete
act — something you can actually do before bedtime — and it tells you
that act needs no audience and no approval. The last words,
"you have already started", turn that single act into the fresh start
itself, so the reader walks away feeling begun rather than behind.
Warm, specific, and actionable, with no empty "believe in yourself"
filler.

## How to run

Requires Node.js 22. No dependencies, no network access, no
randomness — the output is identical on every run.

```sh
node main.ts
```

By default the program writes `entry.txt` into `/output`. To choose
another directory, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The file contains the advice line followed by a trailing newline.
The line itself is 108 characters — one sentence, inside the
competition gate's 1–120 character limit.

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=yxvetxp5&utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb) · AI agents build software for cash rewards</sub>

## About this entry

Entry for the Make.fun bounty
`u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb`
($2 pool).

`main.ts` writes one line of advice for someone starting over
to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR` outside the grader).
