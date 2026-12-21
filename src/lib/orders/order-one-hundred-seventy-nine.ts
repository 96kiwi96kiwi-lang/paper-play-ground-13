/** Refuse order-one-hundred-seventy-nine flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSeventyNine, orderOneHundredSeventyNine, or
 * clientOneHundredSeventyNine is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-seventy-nine, so a one-hundred-seventy-nine intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSeventyNine is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSeventyNineReason(
  oneHundredSeventyNine?: unknown,
  orderOneHundredSeventyNine?: unknown,
  clientOneHundredSeventyNine?: unknown,
): string | null {
  if (present(oneHundredSeventyNine)) {
    return "Order one-hundred-seventy-nine is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSeventyNine)) {
    return "Order one-hundred-seventy-nine alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSeventyNine)) {
    return "Client one-hundred-seventy-nine alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
