/** Refuse order-seventy-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present seventySeven, orderSeventySeven, or
 * clientSeventySeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order seventy-seven, so a seventy-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. Seventy-seven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSeventySevenReason(
  seventySeven?: unknown,
  orderSeventySeven?: unknown,
  clientSeventySeven?: unknown,
): string | null {
  if (present(seventySeven)) {
    return "Order seventy-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSeventySeven)) {
    return "Order seventy-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSeventySeven)) {
    return "Client seventy-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
