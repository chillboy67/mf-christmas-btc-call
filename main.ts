// Entry for make.fun: Christmas Day Bitcoin Call.
// One tight outlook: where BTC stands, the drivers that matter into the
// end of 2026, and one Christmas Day price call with a range and a
// stated confidence.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "BTC is at $47,400 after crashing 20% to $40,900 on Dec 5-6 and snapping back, and with the Fed decision ahead, thin holiday liquidity, and $1.8B of weekly ETF outflows still weighing, my Christmas Day call is $44,000-$52,000, most likely $48,000, at 55% confidence - a relief rally that holds into thin holiday trade, not a new bull run.");

// One sentence: current level ($47,400, post-crash rebound), the drivers
// that matter (Fed decision, holiday liquidity, ETF outflows), and the
// call itself - range, point estimate, and stated confidence.
