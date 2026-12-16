/** Refuse order-one-hundred-twenty-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredTwentySix, orderOneHundredTwentySix, or
 * clientOneHundredTwentySix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-twenty-six, so a one-hundred-twenty-six intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredTwentySix is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredTwentySixReason(
  oneHundredTwentySix?: unknown,
  orderOneHundredTwentySix?: unknown,
  clientOneHundredTwentySix?: unknown,
): string | null {
  if (present(oneHundredTwentySix)) {
    return "Order one-hundred-twenty-six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredTwentySix)) {
    return "Order one-hundred-twenty-six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredTwentySix)) {
    return "Client one-hundred-twenty-six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
