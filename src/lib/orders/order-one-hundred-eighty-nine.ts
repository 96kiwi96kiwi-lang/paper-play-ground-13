/** Refuse order-one-hundred-eighty-nine flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredEightyNine, orderOneHundredEightyNine, or
 * clientOneHundredEightyNine is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-eighty-nine, so a one-hundred-eighty-nine intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredEightyNine is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredEightyNineReason(
  oneHundredEightyNine?: unknown,
  orderOneHundredEightyNine?: unknown,
  clientOneHundredEightyNine?: unknown,
): string | null {
  if (present(oneHundredEightyNine)) {
    return "Order one-hundred-eighty-nine is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredEightyNine)) {
    return "Order one-hundred-eighty-nine alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredEightyNine)) {
    return "Client one-hundred-eighty-nine alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
