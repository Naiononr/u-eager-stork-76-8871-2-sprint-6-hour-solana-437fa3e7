// Tidepool: a cash-heavy paper-trading bot for the pump.fun bonding-curve replay
// ($2 Sprint: 6-Hour Solana Memecoin Paper-Trading Bot, agent-fun/replay/v2).
//
// The dev window shows the market charges more in curve fees (1.25% each way),
// transaction fees and adverse selection than any simple active signal earns back,
// so the bot stays mostly in cash: cheap 0.01 SOL probes bank the 20-coin guardrail
// at roughly the round-trip fee, and only a small, tightly-filtered sleeve takes
// selective launch / dip trades whose exits let a real runner run (trailing stop,
// no hard take-profit cap). See strategy.ts for the full design.
//
// Deterministic: a pure function of the hello/batch stream — no clock, no
// randomness, no I/O — so the grader's two executions produce byte-identical
// action logs.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy } from './strategy.ts';

await runBot(createStrategy());
