# Order two-hundred-twenty-three floor

Metadata floor that refuses a present `twoHundredTwentyThree`, `orderTwoHundredTwentyThree`, or `clientTwoHundredTwentyThree` on an order intent.

The spot adapters (paper and KuCoin) do not set or honor an order-two-hundred-twenty-three field. A present value would be ignored and the order would be placed as a plain spot order. This floor refuses it before any adapter so the unsupported flag cannot silently degrade.

This is not a hard-stop. It does not halt the bot or flatten positions. Omitted, null, false, and blank values pass.

Default mode remains paper. No secrets. Live trading still requires server-side owner credentials and operator confirmation.
