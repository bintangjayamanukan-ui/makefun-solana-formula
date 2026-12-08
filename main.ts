// The Daily Solana Research Formula — make.fun entry
// main.ts writes one practical AI workflow formula (1-600 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt when unset.
// No network access at grading time: the formula is embedded at build time.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "DAILY SOL RESEARCH, 06:00 UTC: 1) Pull CoinGecko SOL/USD + 24h volume, Helius RPC tx count and active wallets, Birdeye DEX volume, Santiment social volume, Coinglass funding and open interest. 2) GPT-5 scores: price vs 20d EMA, volume over 2x 30d median, funding over 0.05% per 8h, new wallets up 15% week over week. 3) Alert only when 2+ signals align: Telegram plus PagerDuty, severity set by score. 4) Dedup: Redis key with 6h cooldown per signal; 18:00 UTC digest. 5) Fail-safe: 3 retries with backoff, cache last good values, alert on missing data, cap 10 req/min; runs every day.";

function main(): void {
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 600) {
    throw new Error(`entry must be 1-600 characters, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${text.length} chars to ${outPath}`);
}

main();
