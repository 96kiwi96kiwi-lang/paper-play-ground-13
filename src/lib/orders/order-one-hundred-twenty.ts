/** Refuse order-one-hundred-twenty flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredTwenty, orderOneHundredTwenty, or
 * clientOneHundredTwenty is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-twenty, so a one-hundred-twenty intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredTwenty is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredTwentyReason(
  oneHundredTwenty?: unknown,
  orderOneHundredTwenty?: unknown,
  clientOneHundredTwenty?: unknown,
): string | null {
  if (present(oneHundredTwenty)) {
    return "Order one-hundred-twenty is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredTwenty)) {
    return "Order one-hundred-twenty alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredTwenty)) {
    return "Client one-hundred-twenty alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
