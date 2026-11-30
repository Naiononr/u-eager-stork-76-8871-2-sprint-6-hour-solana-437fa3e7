[![make.fun](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![rank](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/Naiononr/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/rank.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![reward](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/Naiononr/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/reward.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)

# Tidepool — 6-Hour Solana Memecoin Paper-Trading Bot

Entry for the [make.fun competition "$2 Sprint: 6-Hour Solana Memecoin Paper-Trading Bot"](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7) (harness `pumpfun-replay/v2`, 10 SOL paper capital, one winner takes all, must beat holding cash).

## What it does

The dev window shows the market charges more in curve fees (1.25% each way),
transaction fees and adverse selection than any simple active signal earns back
(the house momentum pilot loses ~9.4 SOL, mean-reversion ~4.0 SOL, the
launch-sniper ~0.2–0.5 SOL). Tidepool therefore stays mostly in cash and pays
the cheapest possible price for the guardrails, plus one small, tightly-filtered
sleeve:

1. **Probes** — 0.01 SOL buys on liquid curves, sold whole on the next batch.
   Guardrail work only: each banks one counted round trip (≥ 0.01 SOL on a
   distinct mint) at roughly the round-trip fee. Paced to 28 coins, then stops.
2. **Launch trades** — a very young curve (age ≤ 4 slots) with real early
   demand: ≥ 5 distinct non-creator buyers, ≥ 8 trades, net inflow positive,
   small creator buy, creator not yet sold, price run-up capped at 20%.
   0.01 SOL stake, 6% stop, trailing exit (arms at +6%, trails 8%), max hold
   60 slots so a runner has time to run and a dud is cut fast.
3. **Dip trades** — disabled: every dip variant lost on the dev window.

The bot is deterministic: a pure function of the hello/batch stream — no clock,
no randomness, no I/O — so the grader's two executions produce byte-identical
action logs. Rejected or failed fills are retried instead of stranding a
position.

## Run

The grader runs `node main.ts` (Node ≥ 22.18; the grader runs Node 22.23.4).
No install step: the only dependency is the vendored SDK shim
(`vendor/makefun-bot.ts`, a byte-identical copy of the kit's `sdk/ts` shim).

## Validation (kit offline simulator, frozen dev dataset)

| Configuration | Net PnL | Notes |
|---|---|---|
| Probes only | −0.0058 SOL | 28 coins, maxDD 0.1% |
| Launch sleeve only | −0.0021 SOL | 6 trades |
| **Combined bot** | **−0.0065 SOL** | 66 fills, 33 coins, maxDD 0.10%, halves −0.006 / −0.001 |
| Hold cash | 0.0000 SOL | baseline |

Two launch winners on the dev window (+0.0079 and +0.0022 SOL) against the
probe cost. These are practice numbers on one small dev sample — weak evidence
about the server rank on the fresh final window, not a forecast.

## Files

- `main.ts` — entrypoint: runs the strategy through the SDK shim.
- `strategy.ts` — the whole bot: parameters, probe / launch / dip logic, exits.
- `vendor/makefun-bot.ts` — the kit's replay-protocol SDK shim (vendored).
- `.makefun/owner.json` — claim file naming the entrant wallet.

## License

MIT — see [LICENSE](LICENSE).
