/** Refuse order-seventy-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present seventyOne, orderSeventyOne, or
 * clientSeventyOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order seventy-one, so a seventy-one intent would be ignored and the order would rest or
 * fill as a plain spot order. Seventy-one is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSeventyOneReason(
  seventyOne?: unknown,
  orderSeventyOne?: unknown,
  clientSeventyOne?: unknown,
): string | null {
  if (present(seventyOne)) {
    return "Order seventy-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSeventyOne)) {
    return "Order seventy-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSeventyOne)) {
    return "Client seventy-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
