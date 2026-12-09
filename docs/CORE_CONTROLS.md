# Core risk, order, and grid controls

Default mode is **paper**. Live requires explicit operator confirmation + server-side `OPERATOR_TOKEN` and Trade-only KuCoin keys. No secrets in the frontend.

## Hard-stops (automatic halt until operator clears)

- Daily loss limit (`risk.dailyLossLimitPct`)
- Max drawdown (`risk.maxDrawdownPct`)
- Losing streak (`risk.losingStreakHardStop`)
- Price gap (`risk.priceGapLimitPct`)
- Network error streak

Clearing a halt applies a short post-clear cooldown (does not enable live).

## OrderManager floors (applied before any adapter)

Cash reserve, daily/hourly notional caps, min/max order notional, amount/price precision, concurrent open orders, flip/same-side cooldowns, reject-burst windows, working-notional limits, price-age and limit-deviation checks, consecutive-buy and average-down guards, chase-up protection, supported-pairs (only symbols listed in `TRADING_CONFIG.pairs`), and the experimental unsupported-metadata flags.

A present unsupported metadata flag is refused; omitted/null/false/blank still pass. After all floors pass, the order is submitted to the adapter.

## Grid strategy

- Fee-aware spacing (never thinner than round-trip fee × multiplier)
- Anti-whipsaw min-hold + min-rungs-before-flip
- Inventory ladder with `maxStackedBuys` and strictly lower scale-in
- Reservation TTL with automatic rollback on failed/hung submit
- Rebalance recenters mid and remaps lastLevel so scale-in cannot freeze
- Inventory reconciled with live position so external flatten cannot lock the cap

## Heartbeat watchdog

- Records last bot tick (`orders.staleHeartbeatMs` threshold).
- Emits a WATCHDOG alert (code `stale_heartbeat`) when the tick age exceeds the threshold.
- While the stall continues, re-alerts every half-threshold and includes the last known symbol/action.
- A fresh tick resets the re-alert timer. Does not itself halt trading.

See `src/config/trading.ts` for the exact numeric limits and `SAFETY.md` for the operator checklist.
