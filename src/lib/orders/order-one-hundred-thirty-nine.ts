/** Refuse order-one-hundred-thirty-nine flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredThirtyNine, orderOneHundredThirtyNine, or
 * clientOneHundredThirtyNine is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-thirty-nine, so a one-hundred-thirty-nine intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredThirtyNine is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredThirtyNineReason(
  oneHundredThirtyNine?: unknown,
  orderOneHundredThirtyNine?: unknown,
  clientOneHundredThirtyNine?: unknown,
): string | null {
  if (present(oneHundredThirtyNine)) {
    return "Order one-hundred-thirty-nine is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredThirtyNine)) {
    return "Order one-hundred-thirty-nine alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredThirtyNine)) {
    return "Client one-hundred-thirty-nine alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
