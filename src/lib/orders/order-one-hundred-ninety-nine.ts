/** Refuse order-one-hundred-ninety-nine flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredNinetyNine, orderOneHundredNinetyNine, or
 * clientOneHundredNinetyNine is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-ninety-nine, so a one-hundred-ninety-nine intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredNinetyNine is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredNinetyNineReason(
  oneHundredNinetyNine?: unknown,
  orderOneHundredNinetyNine?: unknown,
  clientOneHundredNinetyNine?: unknown,
): string | null {
  if (present(oneHundredNinetyNine)) {
    return "Order one-hundred-ninety-nine is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredNinetyNine)) {
    return "Order one-hundred-ninety-nine alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredNinetyNine)) {
    return "Client one-hundred-ninety-nine alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
