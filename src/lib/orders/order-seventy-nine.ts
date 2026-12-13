/** Refuse order-seventy-nine flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present seventyNine, orderSeventyNine, or
 * clientSeventyNine is refused: placeLimitOrder / placeMarketOrder do not set an
 * order seventy-nine, so a seventy-nine intent would be ignored and the order would rest or
 * fill as a plain spot order. Seventy-nine is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSeventyNineReason(
  seventyNine?: unknown,
  orderSeventyNine?: unknown,
  clientSeventyNine?: unknown,
): string | null {
  if (present(seventyNine)) {
    return "Order seventy-nine is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSeventyNine)) {
    return "Order seventy-nine alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSeventyNine)) {
    return "Client seventy-nine alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
