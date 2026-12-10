/** Refuse order-forty-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fortySix, orderFortySix, or
 * clientFortySix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order forty-six, so a forty-six intent would be ignored and the order would rest or
 * fill as a plain spot order. Forty-six is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFortySixReason(
  fortySix?: unknown,
  orderFortySix?: unknown,
  clientFortySix?: unknown,
): string | null {
  if (present(fortySix)) {
    return "Order forty-six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFortySix)) {
    return "Order forty-six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFortySix)) {
    return "Client forty-six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
