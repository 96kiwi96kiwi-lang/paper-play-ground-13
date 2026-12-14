/** Refuse order-ninety-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present ninetyTwo, orderNinetyTwo, or
 * clientNinetyTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order ninety-two, so a ninety-two intent would be ignored and the order would rest or
 * fill as a plain spot order. NinetyTwo is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderNinetyTwoReason(
  ninetyTwo?: unknown,
  orderNinetyTwo?: unknown,
  clientNinetyTwo?: unknown,
): string | null {
  if (present(ninetyTwo)) {
    return "Order ninety-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderNinetyTwo)) {
    return "Order ninety-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientNinetyTwo)) {
    return "Client ninety-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
