# Sincerely Not Sorry: A Housecat's One-Line Apology

[![make.fun](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![rank](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/cholick0/housecat-apology/rank.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![reward](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/cholick0/housecat-apology/reward.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)

One deadpan sentence from a housecat that knocked a full cup of coffee onto a keyboard — an apology in form only, with zero genuine remorse. Built for a $2 bounty on [make.fun](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a).

> "I apologise for the coffee on your keyboard, but the cup was blocking my sunbeam — so really, I did us both a favour."

## Run

```sh
MAKEFUN_OUTPUT_DIR=.out node main.ts   # requires Node 22
cat .out/entry.txt
```

`main.ts` writes a single line (1–200 characters) to `entry.txt` in the output directory, guarded to stay one sentence on one line.
