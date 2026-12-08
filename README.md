# paper-play-ground-13

Paper trading bot (default) with an optional live path on KuCoin spot.

**Default is PAPER.** Live mode is never on by default and requires explicit operator confirmation + a server-side operator token.

## Safety

- API keys live only in server environment variables (`KUCOIN_API_KEY`, `KUCOIN_SECRET`, `KUCOIN_PASSWORD`).
- The frontend never receives keys or secrets.
- Withdraw permission is refused; the key must be Trade-only.
- Hard-stops (daily loss, max drawdown, losing streak, price gap, network errors) halt the bot until an operator clears them.
- After an operator clears a halt, a short post-clear cooldown (60s) is applied so the bot does not immediately re-submit. The cooldown is not a halt.
- OrderManager applies cash-reserve, daily-trade-cap, notional, precision, alias, supported-pairs, and a set of metadata floors (unsupported flags such as order-nothing … order-twenty-eight and earlier variants) before any adapter call. A present unsupported metadata flag is refused; omitted/null/false/blank still pass.
- No live trading occurs without owner credentials present on the server.

See `SAFETY.md` for the full checklist and `docs/CORE_CONTROLS.md` for a concise summary of the real risk, order, and grid controls.

## Current status

**Hour 19 (odd, 2026-12-08):** Wired the order-twenty-eight metadata floor into the persistent OrderManager. A present `twentyEight`, `orderTwentyEight`, or `clientTwentyEight` is refused before the adapter, together with the order-twenty-seven and earlier metadata floors. Hard-stops, Paper/Live gating, default-paper, post-clear cooldown, supported-pairs, and real adapter submission after floors are unchanged. No secrets. No live without server-side owner credentials.

## Run

```bash
npm install
npm run dev
```

Paper mode works without any API keys.
