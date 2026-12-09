# Progress

- Paper default locked in.
- Risk hard-stops (daily loss, drawdown, streak, price gap, network) + post-clear cooldown.
- OrderManager floors (notional, precision, cooldowns, concurrent, grid inventory, etc.).
- Paper / Live switch is server-side only; keys never reach the client.
- Grid strategy with fee-aware spacing, reservation TTL, and inventory ladder.
- README + SAFETY checklist expanded.
- Heartbeat watchdog re-alerts on continuous stalls (half-threshold) and includes last tick context.

Next ideas (non-blocking): further grid polish or additional strategy metrics.
