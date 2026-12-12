/** Refuse order-seventy-four flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present seventyFour, orderSeventyFour, or
 * clientSeventyFour is refused: placeLimitOrder / placeMarketOrder do not set an
 * order seventy-four, so a seventy-four intent would be ignored and the order would rest or
 * fill as a plain spot order. Seventy-four is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSeventyFourReason(
  seventyFour?: unknown,
  orderSeventyFour?: unknown,
  clientSeventyFour?: unknown,
): string | null {
  if (present(seventyFour)) {
    return "Order seventy-four is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSeventyFour)) {
    return "Order seventy-four alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSeventyFour)) {
    return "Client seventy-four alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
