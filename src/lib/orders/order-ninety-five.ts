/** Refuse order-ninety-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present ninetyFive, orderNinetyFive, or
 * clientNinetyFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order ninety-five, so a ninety-five intent would be ignored and the order would rest or
 * fill as a plain spot order. NinetyFive is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderNinetyFiveReason(
  ninetyFive?: unknown,
  orderNinetyFive?: unknown,
  clientNinetyFive?: unknown,
): string | null {
  if (present(ninetyFive)) {
    return "Order ninety-five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderNinetyFive)) {
    return "Order ninety-five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientNinetyFive)) {
    return "Client ninety-five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
