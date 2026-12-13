/** Refuse order-seventy-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present seventyEight, orderSeventyEight, or
 * clientSeventyEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order seventy-eight, so a seventy-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. Seventy-eight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSeventyEightReason(
  seventyEight?: unknown,
  orderSeventyEight?: unknown,
  clientSeventyEight?: unknown,
): string | null {
  if (present(seventyEight)) {
    return "Order seventy-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSeventyEight)) {
    return "Order seventy-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSeventyEight)) {
    return "Client seventy-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
