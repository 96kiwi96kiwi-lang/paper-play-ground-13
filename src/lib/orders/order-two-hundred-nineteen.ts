/** Refuse order-two-hundred-nineteen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredNineteen, orderTwoHundredNineteen, or
 * clientTwoHundredNineteen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-nineteen, so a two-hundred-nineteen intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredNineteen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredNineteenReason(
  twoHundredNineteen?: unknown,
  orderTwoHundredNineteen?: unknown,
  clientTwoHundredNineteen?: unknown,
): string | null {
  if (present(twoHundredNineteen)) {
    return "Order two-hundred-nineteen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredNineteen)) {
    return "Order two-hundred-nineteen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredNineteen)) {
    return "Client two-hundred-nineteen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
