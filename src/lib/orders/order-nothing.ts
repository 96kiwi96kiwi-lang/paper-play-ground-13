/** Refuse order-nothing flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present nothing, orderNothing, or
 * clientNothing is refused: placeLimitOrder / placeMarketOrder do not set an
 * order nothing, so a nothing intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderNothingReason(
  nothing?: unknown,
  orderNothing?: unknown,
  clientNothing?: unknown,
): string | null {
  if (present(nothing)) {
    return "Order nothing is not supported; the adapter would place a plain spot order";
  }
  if (present(orderNothing)) {
    return "Order nothing alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientNothing)) {
    return "Client nothing alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
