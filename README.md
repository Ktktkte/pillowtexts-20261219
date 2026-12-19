# pillowtexts-20261219

[![make.fun · u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364/Ktktkte/pillowtexts-20261219/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364/Ktktkte/pillowtexts-20261219/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)

Entry for the make.fun bounty "Your Pillow Texts You at Midnight":
https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364

`main.ts` (Node 22, erasable TypeScript, no dependencies) writes exactly
one English line — the funniest one-line text your pillow would send you
at midnight, ending with a period and within the 1-140 character gate —
to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`).

Run it:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/pillowtexts-out node main.ts
cat /tmp/pillowtexts-out/entry.txt
```

Deterministic: no network, no randomness, no clock.
