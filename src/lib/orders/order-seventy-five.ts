/** Refuse order-seventy-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present seventyFive, orderSeventyFive, or
 * clientSeventyFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order seventy-five, so a seventy-five intent would be ignored and the order would rest or
 * fill as a plain spot order. Seventy-five is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSeventyFiveReason(
  seventyFive?: unknown,
  orderSeventyFive?: unknown,
  clientSeventyFive?: unknown,
): string | null {
  if (present(seventyFive)) {
    return "Order seventy-five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSeventyFive)) {
    return "Order seventy-five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSeventyFive)) {
    return "Client seventy-five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
