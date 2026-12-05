import { mkdirSync, writeFileSync } from "node:fs";
const call =
  "BTC $47,300 at 21:00 WIB. The $42,000 wick swept the last sell-side liquidity and flushed overleveraged longs, leaving daily RSI near 14; with sellers exhausted, price retraces half the $52,700 to $42,000 flush into the $46k-$50.5k gap. A 4h close below $42,000 voids it.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, call, "utf8");
