/** Refuse order-one-hundred-eighty-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredEightySix, orderOneHundredEightySix, or
 * clientOneHundredEightySix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-eighty-six, so a one-hundred-eighty-six intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredEightySix is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredEightySixReason(
  oneHundredEightySix?: unknown,
  orderOneHundredEightySix?: unknown,
  clientOneHundredEightySix?: unknown,
): string | null {
  if (present(oneHundredEightySix)) {
    return "Order one-hundred-eighty-six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredEightySix)) {
    return "Order one-hundred-eighty-six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredEightySix)) {
    return "Client one-hundred-eighty-six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
