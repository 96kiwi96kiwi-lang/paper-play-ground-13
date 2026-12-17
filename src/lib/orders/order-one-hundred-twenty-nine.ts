/** Refuse order-one-hundred-twenty-nine flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredTwentyNine, orderOneHundredTwentyNine, or
 * clientOneHundredTwentyNine is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-twenty-nine, so a one-hundred-twenty-nine intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredTwentyNine is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredTwentyNineReason(
  oneHundredTwentyNine?: unknown,
  orderOneHundredTwentyNine?: unknown,
  clientOneHundredTwentyNine?: unknown,
): string | null {
  if (present(oneHundredTwentyNine)) {
    return "Order one-hundred-twenty-nine is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredTwentyNine)) {
    return "Order one-hundred-twenty-nine alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredTwentyNine)) {
    return "Client one-hundred-twenty-nine alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
