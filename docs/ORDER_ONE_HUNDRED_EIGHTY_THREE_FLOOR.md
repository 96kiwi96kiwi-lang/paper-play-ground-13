# Order one-hundred-eighty-three floor

`orderOneHundredEightyThreeReason` refuses a present `oneHundredEightyThree`, `orderOneHundredEightyThree`, or `clientOneHundredEightyThree`. Paper and KuCoin adapters place one plain spot order and do not attach a one-hundred-eighty-three tag, so a present value would otherwise be dropped and the order would rest or fill as a plain spot order.

Omitted, null, false, and blank pass. Zero is present and is refused.

This is a metadata floor, not a halt, and does not flatten positions.

`OrderManager.submit` calls `orderOneHundredEightyThreeReason` after the one-hundred-eighty-two floor and before the adapter, so a refuse does not burn `maxRejectsInWindow`. A submit cannot carry these fields past the manager. No secrets.
