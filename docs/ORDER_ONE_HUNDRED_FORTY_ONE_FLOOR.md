# Order one-hundred-forty-one floor

`orderOneHundredFortyOneReason` refuses a present `oneHundredFortyOne`, `orderOneHundredFortyOne`, or `clientOneHundredFortyOne`.

Paper and KuCoin adapters place one plain spot order and do not attach a one-hundred-forty-one tag, so a present value would otherwise be dropped and the order would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. This is a metadata floor, not a halt.
