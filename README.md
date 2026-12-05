# paper-play-ground-13

Paper trading bot (default) with an optional live path on KuCoin spot.

**Default is PAPER.** Live mode is never on by default and requires explicit operator confirmation + a server-side operator token.

## Safety

- API keys live only in server environment variables (`KUCOIN_API_KEY`, `KUCOIN_SECRET`, `KUCOIN_PASSWORD`).
- The frontend never receives keys or secrets.
- Withdraw permission is refused; the key must be Trade-only.
- Hard-stops (daily loss, max drawdown, losing streak, price gap, network errors) halt the bot until an operator clears them.
- OrderManager applies cash-reserve, daily-trade-cap, notional, precision, alias, and a set of metadata floors (unsupported flags such as order-lack, order-poverty, and earlier variants) before any adapter call. A present unsupported metadata flag is refused; omitted/null/false/blank still pass.
- No live trading occurs without owner credentials present on the server.

See `SAFETY.md` for the full checklist.

## Current status

**Hour (odd):** Condensed the safety documentation. README and SAFETY.md now summarize the metadata-floor family instead of enumerating every order-XXX variant. Runtime behavior is unchanged: OrderManager still refuses unsupported metadata before the adapter, hard-stops remain authoritative, and the Paper/Live switch continues to require a server-side operator token. Default remains paper. No secrets. No live without server-side owner credentials.

## Run

```bash
npm install
npm run dev
```

Paper mode works without any API keys.
