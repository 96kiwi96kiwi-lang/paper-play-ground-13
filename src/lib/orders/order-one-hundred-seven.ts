/** Refuse order-one-hundred-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSeven, orderOneHundredSeven, or
 * clientOneHundredSeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-seven, so a one-hundred-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSeven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSevenReason(
  oneHundredSeven?: unknown,
  orderOneHundredSeven?: unknown,
  clientOneHundredSeven?: unknown,
): string | null {
  if (present(oneHundredSeven)) {
    return "Order one-hundred-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSeven)) {
    return "Order one-hundred-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSeven)) {
    return "Client one-hundred-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
