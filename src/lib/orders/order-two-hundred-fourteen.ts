/** Refuse order-two-hundred-fourteen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredFourteen, orderTwoHundredFourteen, or
 * clientTwoHundredFourteen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-fourteen, so a two-hundred-fourteen intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredFourteen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredFourteenReason(
  twoHundredFourteen?: unknown,
  orderTwoHundredFourteen?: unknown,
  clientTwoHundredFourteen?: unknown,
): string | null {
  if (present(twoHundredFourteen)) {
    return "Order two-hundred-fourteen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredFourteen)) {
    return "Order two-hundred-fourteen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredFourteen)) {
    return "Client two-hundred-fourteen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
