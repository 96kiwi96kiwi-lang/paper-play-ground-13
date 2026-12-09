# Safety & operator checklist

**Default is paper.** Live is off until you deliberately turn it on with server-side credentials and an operator token.

## Before any live trading

1. Create a KuCoin API key with **Trade only** (no Withdraw, no Transfer).
2. Store `KUCOIN_API_KEY`, `KUCOIN_SECRET`, `KUCOIN_PASSWORD` only in the server environment. Never in the frontend or in git.
3. Set a strong `OPERATOR_TOKEN` (also server-only).
4. Confirm the key page shows Withdraw disabled. The server inspects permissions and fails closed if Withdraw is present or unreadable (unless you explicitly set `KUCOIN_ALLOW_UNVERIFIED_KEY=1` after manual verification).
5. Start in paper. Observe hard-stops, cooldowns, and grid behavior.
6. Only then request live mode through the dashboard / server function with confirmation + operator token.

## Hard-stops (automatic)

The bot halts and refuses new orders when any of these fire:

- Daily loss limit
- Max drawdown
- Losing streak
- Price gap larger than configured limit
- Consecutive network / exchange errors

An operator can clear the halt (requires operator token). Clearing sets a short post-clear cooldown so trading does not resume instantly. Clearing does **not** switch the bot into live mode.

## Order floors (always applied)

Before any adapter (paper or KuCoin) sees an order, OrderManager enforces:

- Supported pairs only
- Min / max notional, precision, cash reserve
- Daily and hourly buy/sell notional caps
- Concurrent open-order limits
- Same-side and flip cooldowns
- Reject-burst windows
- Working-notional limits
- Price-age and limit-deviation checks
- Consecutive-buy, average-down, and chase-up guards
- Grid reservation TTL and inventory clamps

A refused order never reaches the exchange.

## Secrets

- Never commit `.env` or real keys.
- `.env.example` contains only placeholders.
- Frontend responses deliberately omit credentials.

## What this bot will not do

- Withdraw funds
- Trade pairs outside the configured allow-list
- Bypass risk or order floors
- Enable live mode without server-side keys and operator confirmation

If you are unsure, stay in paper.
