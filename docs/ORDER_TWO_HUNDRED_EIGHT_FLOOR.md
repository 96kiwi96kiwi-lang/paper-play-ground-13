# Order two-hundred-eight floor

Refuse present `twoHundredEight`, `orderTwoHundredEight`, or `clientTwoHundredEight` metadata before any adapter.

Spot adapters do not set or forward these fields. A present value would be ignored and the order would rest or fill as a plain spot order. The floor refuses the intent so unsupported metadata cannot degrade silently.

This is a metadata floor, not a hard-stop. It does not flatten positions or change mode.

Default remains paper. No secrets.
