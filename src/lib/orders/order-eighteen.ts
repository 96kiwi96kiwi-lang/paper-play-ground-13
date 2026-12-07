/** Refuse order-eighteen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present eighteen, orderEighteen, or
 * clientEighteen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order eighteen, so an eighteen intent would be ignored and the order would rest or
 * fill as a plain spot order. Eighteen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderEighteenReason(
  eighteen?: unknown,
  orderEighteen?: unknown,
  clientEighteen?: unknown,
): string | null {
  if (present(eighteen)) {
    return "Order eighteen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderEighteen)) {
    return "Order eighteen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientEighteen)) {
    return "Client eighteen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
