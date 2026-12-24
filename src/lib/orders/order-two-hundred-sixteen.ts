/** Refuse order-two-hundred-sixteen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredSixteen, orderTwoHundredSixteen, or
 * clientTwoHundredSixteen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-sixteen, so a two-hundred-sixteen intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredSixteen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredSixteenReason(
  twoHundredSixteen?: unknown,
  orderTwoHundredSixteen?: unknown,
  clientTwoHundredSixteen?: unknown,
): string | null {
  if (present(twoHundredSixteen)) {
    return "Order two-hundred-sixteen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredSixteen)) {
    return "Order two-hundred-sixteen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredSixteen)) {
    return "Client two-hundred-sixteen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
