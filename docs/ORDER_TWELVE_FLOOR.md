# Order twelve metadata floor

Spot adapters do not set an order-twelve flag. A present `twelve`, `orderTwelve`, or `clientTwelve` is refused by OrderManager before any adapter call.

- Omitted, `null`, `false`, and blank still pass.
- A present unsupported flag is refused and does not burn reject windows or halt the bot.
- This is a metadata floor, not a hard-stop.

Wired in Hour 9 (odd, 2026-12-07).
