/** Refuse order-ninety-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present ninetyOne, orderNinetyOne, or
 * clientNinetyOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order ninety-one, so a ninety-one intent would be ignored and the order would rest or
 * fill as a plain spot order. NinetyOne is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderNinetyOneReason(
  ninetyOne?: unknown,
  orderNinetyOne?: unknown,
  clientNinetyOne?: unknown,
): string | null {
  if (present(ninetyOne)) {
    return "Order ninety-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderNinetyOne)) {
    return "Order ninety-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientNinetyOne)) {
    return "Client ninety-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
