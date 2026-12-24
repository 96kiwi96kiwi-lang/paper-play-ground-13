/** Refuse order-two-hundred-fifteen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredFifteen, orderTwoHundredFifteen, or
 * clientTwoHundredFifteen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-fifteen, so a two-hundred-fifteen intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredFifteen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredFifteenReason(
  twoHundredFifteen?: unknown,
  orderTwoHundredFifteen?: unknown,
  clientTwoHundredFifteen?: unknown,
): string | null {
  if (present(twoHundredFifteen)) {
    return "Order two-hundred-fifteen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredFifteen)) {
    return "Order two-hundred-fifteen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredFifteen)) {
    return "Client two-hundred-fifteen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
