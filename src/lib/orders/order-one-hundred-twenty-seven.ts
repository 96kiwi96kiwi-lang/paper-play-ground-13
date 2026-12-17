/** Refuse order-one-hundred-twenty-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredTwentySeven, orderOneHundredTwentySeven, or
 * clientOneHundredTwentySeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-twenty-seven, so a one-hundred-twenty-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredTwentySeven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredTwentySevenReason(
  oneHundredTwentySeven?: unknown,
  orderOneHundredTwentySeven?: unknown,
  clientOneHundredTwentySeven?: unknown,
): string | null {
  if (present(oneHundredTwentySeven)) {
    return "Order one-hundred-twenty-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredTwentySeven)) {
    return "Order one-hundred-twenty-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredTwentySeven)) {
    return "Client one-hundred-twenty-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
