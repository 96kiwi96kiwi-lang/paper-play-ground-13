/** Refuse order-forty-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fortySeven, orderFortySeven, or
 * clientFortySeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order forty-seven, so a forty-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. Forty-seven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFortySevenReason(
  fortySeven?: unknown,
  orderFortySeven?: unknown,
  clientFortySeven?: unknown,
): string | null {
  if (present(fortySeven)) {
    return "Order forty-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFortySeven)) {
    return "Order forty-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFortySeven)) {
    return "Client forty-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
