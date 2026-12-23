# paper-play-ground-13

Paper-first trading bot playground. Default mode is **paper**. Live trading is opt-in and requires server-side credentials only.

## Safety first

- Mode defaults to `paper` in `src/config/trading.ts`.
- API keys, secrets, and passphrases never leave the server. The frontend never receives them.
- Live mode requires an explicit operator confirmation plus a valid `OPERATOR_TOKEN`.
- Hard-stops (daily loss, max drawdown, losing streak, price gap, network errors) halt the bot until an operator clears them.
- See [SAFETY.md](./SAFETY.md) for the full operator checklist and [docs/CORE_CONTROLS.md](./docs/CORE_CONTROLS.md) for the control list.

## Quick start

```bash
cp .env.example .env   # fill only if you intentionally enable live
npm install
npm run dev
```

Paper mode works without any exchange credentials.

## Modes

| Mode  | Description                                      | Credentials required |
|-------|--------------------------------------------------|----------------------|
| paper | Simulated balances and fills (default)         | None                 |
| live  | Real KuCoin spot orders                          | Server-side only     |

Switching to live is a server function. It fails closed if keys are missing, if Withdraw permission is detected, or if the operator token is absent.

## Risk & orders

All order submits (paper or live) pass through the same OrderManager floors and the central risk engine before reaching any adapter.

Hard-stops set a halt that blocks further trading until cleared. Clearing applies a short cooldown and does not enable live mode.

## Strategies

Momentum, mean-reversion, RSI, and a fee-aware grid with inventory ladder, reservation TTL, and anti-whipsaw rules.

## Current status

**Hour 3 (odd, 2026-12-23):** OrderManager.submit now also enforces the order-one-hundred-ninety-four metadata floor. A present `oneHundredNinetyFour`, `orderOneHundredNinetyFour`, or `clientOneHundredNinetyFour` is refused before any adapter (matching the prior one-hundred-ninety-three pattern). Restored working OrderManager. Amount precision floor remains. Dummy metadata floors extended. Default remains paper. No secrets. No live without server-side owner credentials.

## Never

- Commit real API keys or tokens.
- Force live mode without owner credentials and explicit confirmation.
- Bypass the risk engine or OrderManager floors.

---

This is a research / paper playground. Not financial advice. Use at your own risk.
