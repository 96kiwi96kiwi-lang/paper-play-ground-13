# Progress

- Paper default locked in.
- Risk hard-stops (daily loss, drawdown, streak, price gap, network) + post-clear cooldown.
- OrderManager floors (notional, precision, cooldowns, concurrent, grid inventory, etc.).
- Paper / Live switch is server-side only; keys never reach the client.
- Grid strategy with fee-aware spacing, reservation TTL, and inventory ladder.
- README + SAFETY checklist expanded.
- Heartbeat watchdog re-alerts on continuous stalls (half-threshold) and includes last tick context.

**Hour 17 (odd, 2026-12-09):** Added the order-thirty-eight metadata floor. A present `thirtyEight`, `orderThirtyEight`, or `clientThirtyEight` is refused before the adapter, together with the order-thirty-seven and earlier metadata floors. Hard-stops, Paper/Live gating, default-paper, post-clear cooldown, supported-pairs, and real adapter submission after floors are unchanged. No secrets. No live without server-side owner credentials.

Next ideas (non-blocking): further grid polish or additional strategy metrics.
