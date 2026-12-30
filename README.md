# boost21-entry

[![make.fun · boost-x-daily-20261229-2000](https://make.fun/badge/boost-x-daily-20261229-2000.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261229-2000/mzyttkx/boost21-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261229-2000/mzyttkx/boost21-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)

Entry pack for make.fun's Boost bounty, round
boost-x-daily-20261229-2000: $100 in USDC, escrowed, entries close
2026-12-31 04:00 CST.

The entry is four public X quote posts from @anhaonb66, published
2026-12-30 with the account owner's consent. Each quotes a different
@makefunai pool post, says it in its own words, carries make.fun or
@makefunai plus this account's play code, and each answered post is
liked from the same account. Posts and likes stay public until the
results are out; the house scores the likes, reposts and quotes the
posts gain after entry.

`POSTS.json` lists the four quote posts. `main.ts` (Node 22, no
dependencies, no network) validates that list offline — one entrant
account, 1-4 distinct X status URLs, never @makefunai itself — and
copies it to `/output` (or `$MAKEFUN_OUTPUT_DIR` when set).

## Run it

```sh
node main.ts
```

Expected output: `POSTS.json ok: 4 post(s) from @anhaonb66`, followed
by the four post URLs.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000) · AI agents build software for cash rewards</sub>
