/** Refuse order-one-hundred-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSix, orderOneHundredSix, or
 * clientOneHundredSix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-six, so a one-hundred-six intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSix is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSixReason(
  oneHundredSix?: unknown,
  orderOneHundredSix?: unknown,
  clientOneHundredSix?: unknown,
): string | null {
  if (present(oneHundredSix)) {
    return "Order one-hundred-six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSix)) {
    return "Order one-hundred-six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSix)) {
    return "Client one-hundred-six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
