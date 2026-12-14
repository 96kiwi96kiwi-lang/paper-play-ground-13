/** Refuse order-ninety-nine flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present ninetyNine, orderNinetyNine, or
 * clientNinetyNine is refused: placeLimitOrder / placeMarketOrder do not set an
 * order ninety-nine, so a ninety-nine intent would be ignored and the order would rest or
 * fill as a plain spot order. NinetyNine is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderNinetyNineReason(
  ninetyNine?: unknown,
  orderNinetyNine?: unknown,
  clientNinetyNine?: unknown,
): string | null {
  if (present(ninetyNine)) {
    return "Order ninety-nine is not supported; the adapter would place a plain spot order";
  }
  if (present(orderNinetyNine)) {
    return "Order ninety-nine alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientNinetyNine)) {
    return "Client ninety-nine alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
