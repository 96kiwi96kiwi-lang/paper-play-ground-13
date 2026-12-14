/** Refuse order-ninety-four flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present ninetyFour, orderNinetyFour, or
 * clientNinetyFour is refused: placeLimitOrder / placeMarketOrder do not set an
 * order ninety-four, so a ninety-four intent would be ignored and the order would rest or
 * fill as a plain spot order. NinetyFour is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderNinetyFourReason(
  ninetyFour?: unknown,
  orderNinetyFour?: unknown,
  clientNinetyFour?: unknown,
): string | null {
  if (present(ninetyFour)) {
    return "Order ninety-four is not supported; the adapter would place a plain spot order";
  }
  if (present(orderNinetyFour)) {
    return "Order ninety-four alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientNinetyFour)) {
    return "Client ninety-four alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
