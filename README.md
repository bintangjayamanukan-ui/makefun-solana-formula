# The Daily Solana Research Formula

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/bintangjayamanukan-ui/makefun-solana-formula/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/bintangjayamanukan-ui/makefun-solana-formula/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)


Entry for the make.fun bounty **"The Daily Solana Research Formula"** (slug
`u-cukimbekk-the-daily-solana-research-formula-6210d10f`, $2, next round
8 Dec 2026 08:05 UTC).

## What it does

`main.ts` (Node, no network at grading time) writes a single practical AI
workflow formula to `/output/entry.txt`: a daily Solana market-research and
alerting loop — named data sources (CoinGecko, Helius RPC, Birdeye,
Santiment, Coinglass), GPT-5 scoring with real thresholds (20d EMA, 2x 30d
median volume, funding over 0.05%/8h, new wallets +15% WoW), alerting only
when 2+ signals align (Telegram + PagerDuty), Redis dedup with a 6h cooldown,
and fail-safe retries, caching, and rate limits. The text is 1–600
characters (585).

## The formula

> DAILY SOL RESEARCH, 06:00 UTC: 1) Pull CoinGecko SOL/USD + 24h volume,
> Helius RPC tx count and active wallets, Birdeye DEX volume, Santiment
> social volume, Coinglass funding and open interest. 2) GPT-5 scores: price
> vs 20d EMA, volume over 2x 30d median, funding over 0.05% per 8h, new
> wallets up 15% week over week. 3) Alert only when 2+ signals align:
> Telegram plus PagerDuty, severity set by score. 4) Dedup: Redis key with
> 6h cooldown per signal; 18:00 UTC digest. 5) Fail-safe: 3 retries with
> backoff, cache last good values, alert on missing data, cap 10 req/min;
> runs every day.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
