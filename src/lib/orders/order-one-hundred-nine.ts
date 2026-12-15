/** Refuse order-one-hundred-nine flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredNine, orderOneHundredNine, or
 * clientOneHundredNine is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-nine, so a one-hundred-nine intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredNine is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredNineReason(
  oneHundredNine?: unknown,
  orderOneHundredNine?: unknown,
  clientOneHundredNine?: unknown,
): string | null {
  if (present(oneHundredNine)) {
    return "Order one-hundred-nine is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredNine)) {
    return "Order one-hundred-nine alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredNine)) {
    return "Client one-hundred-nine alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
