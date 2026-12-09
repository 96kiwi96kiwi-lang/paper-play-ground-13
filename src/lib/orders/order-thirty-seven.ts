/** Refuse order-thirty-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present thirtySeven, orderThirtySeven, or
 * clientThirtySeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order thirty-seven, so a thirty-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. Thirty-seven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderThirtySevenReason(
  thirtySeven?: unknown,
  orderThirtySeven?: unknown,
  clientThirtySeven?: unknown,
): string | null {
  if (present(thirtySeven)) {
    return "Order thirty-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderThirtySeven)) {
    return "Order thirty-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientThirtySeven)) {
    return "Client thirty-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
