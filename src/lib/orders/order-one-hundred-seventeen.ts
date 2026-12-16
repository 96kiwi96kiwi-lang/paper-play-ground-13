/** Refuse order-one-hundred-seventeen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSeventeen, orderOneHundredSeventeen, or
 * clientOneHundredSeventeen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-seventeen, so a one-hundred-seventeen intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSeventeen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSeventeenReason(
  oneHundredSeventeen?: unknown,
  orderOneHundredSeventeen?: unknown,
  clientOneHundredSeventeen?: unknown,
): string | null {
  if (present(oneHundredSeventeen)) {
    return "Order one-hundred-seventeen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSeventeen)) {
    return "Order one-hundred-seventeen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSeventeen)) {
    return "Client one-hundred-seventeen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
