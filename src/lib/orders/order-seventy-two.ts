/** Refuse order-seventy-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present seventyTwo, orderSeventyTwo, or
 * clientSeventyTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order seventy-two, so a seventy-two intent would be ignored and the order would rest or
 * fill as a plain spot order. Seventy-two is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSeventyTwoReason(
  seventyTwo?: unknown,
  orderSeventyTwo?: unknown,
  clientSeventyTwo?: unknown,
): string | null {
  if (present(seventyTwo)) {
    return "Order seventy-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSeventyTwo)) {
    return "Order seventy-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSeventyTwo)) {
    return "Client seventy-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
