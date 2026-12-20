/** Refuse order-one-hundred-fifty-nine flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFiftyNine, orderOneHundredFiftyNine, or
 * clientOneHundredFiftyNine is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-fifty-nine, so a one-hundred-fifty-nine intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFiftyNine is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFiftyNineReason(
  oneHundredFiftyNine?: unknown,
  orderOneHundredFiftyNine?: unknown,
  clientOneHundredFiftyNine?: unknown,
): string | null {
  if (present(oneHundredFiftyNine)) {
    return "Order one-hundred-fifty-nine is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFiftyNine)) {
    return "Order one-hundred-fifty-nine alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFiftyNine)) {
    return "Client one-hundred-fifty-nine alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
