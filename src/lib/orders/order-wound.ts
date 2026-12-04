/** Refuse order-wound flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present wound, orderWound, or
 * clientWound is refused: placeLimitOrder / placeMarketOrder do not set an
 * order wound, so a wound intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderWoundReason(
  wound?: unknown,
  orderWound?: unknown,
  clientWound?: unknown,
): string | null {
  if (present(wound)) {
    return "Order wound is not supported; the adapter would place a plain spot order";
  }
  if (present(orderWound)) {
    return "Order wound alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientWound)) {
    return "Client wound alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
