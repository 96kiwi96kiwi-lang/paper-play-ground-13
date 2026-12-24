/** Refuse order-two-hundred-thirteen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredThirteen, orderTwoHundredThirteen, or
 * clientTwoHundredThirteen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-thirteen, so a two-hundred-thirteen intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredThirteen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredThirteenReason(
  twoHundredThirteen?: unknown,
  orderTwoHundredThirteen?: unknown,
  clientTwoHundredThirteen?: unknown,
): string | null {
  if (present(twoHundredThirteen)) {
    return "Order two-hundred-thirteen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredThirteen)) {
    return "Order two-hundred-thirteen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredThirteen)) {
    return "Client two-hundred-thirteen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
