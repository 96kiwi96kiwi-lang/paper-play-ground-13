/** Refuse order-thirty-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present thirtySix, orderThirtySix, or
 * clientThirtySix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order thirty-six, so a thirty-six intent would be ignored and the order would rest or
 * fill as a plain spot order. Thirty-six is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderThirtySixReason(
  thirtySix?: unknown,
  orderThirtySix?: unknown,
  clientThirtySix?: unknown,
): string | null {
  if (present(thirtySix)) {
    return "Order thirty-six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderThirtySix)) {
    return "Order thirty-six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientThirtySix)) {
    return "Client thirty-six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
