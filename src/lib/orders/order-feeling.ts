/** Refuse order-feeling flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present feeling, orderFeeling, or
 * clientFeeling is refused: placeLimitOrder / placeMarketOrder do not set an
 * order feeling, so a feeling intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFeelingReason(
  feeling?: unknown,
  orderFeeling?: unknown,
  clientFeeling?: unknown,
): string | null {
  if (present(feeling)) {
    return "Order feeling is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFeeling)) {
    return "Order feeling alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFeeling)) {
    return "Client feeling alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
