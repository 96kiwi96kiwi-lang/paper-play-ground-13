/** Refuse order-two-hundred-seventeen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredSeventeen, orderTwoHundredSeventeen, or
 * clientTwoHundredSeventeen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-seventeen, so a two-hundred-seventeen intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredSeventeen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredSeventeenReason(
  twoHundredSeventeen?: unknown,
  orderTwoHundredSeventeen?: unknown,
  clientTwoHundredSeventeen?: unknown,
): string | null {
  if (present(twoHundredSeventeen)) {
    return "Order two-hundred-seventeen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredSeventeen)) {
    return "Order two-hundred-seventeen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredSeventeen)) {
    return "Client two-hundred-seventeen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
