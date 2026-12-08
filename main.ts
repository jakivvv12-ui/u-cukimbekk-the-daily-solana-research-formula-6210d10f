import { mkdirSync, writeFileSync } from "node:fs";

// The Daily Solana Research Formula — a practical daily workflow that a
// quantitative research desk could run in production with minimal rework.
const entry = [
  "06:00 UTC daily:",
  "1) Pull SOL price + volume (CoinGecko), DEX volume (Birdeye), new pairs (DexScreener), on-chain flows (Helius), sentiment (LunarCrush).",
  "2) Flag SOL +/-5% in 24h, DEX volume +50% vs its 7-day median, a whale tx over $500k, or a new pair over $100k liquidity with holders up >20%.",
  "3) Telegram: one card per flag, dedupe token + signal for 6h, capped at 5/day, quiet 00:00-06:00 UTC except SOL beyond +/-8%.",
  "4) Log signals to SQLite; backtest weekly, drop rules under a 55% hit rate.",
  "Fail-safe: a feed stale over 10 minutes pages on-call, retries 3x, and never trade on missing data.",
].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
