/** Refuse order-ninety-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present ninetyEight, orderNinetyEight, or
 * clientNinetyEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order ninety-eight, so a ninety-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. NinetyEight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderNinetyEightReason(
  ninetyEight?: unknown,
  orderNinetyEight?: unknown,
  clientNinetyEight?: unknown,
): string | null {
  if (present(ninetyEight)) {
    return "Order ninety-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderNinetyEight)) {
    return "Order ninety-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientNinetyEight)) {
    return "Client ninety-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
