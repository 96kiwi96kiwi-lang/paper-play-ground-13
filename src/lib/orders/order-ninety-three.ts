/** Refuse order-ninety-three flags the spot adapters do not set. Not a halt. */


/**
 * Omitted, null, false, and blank pass. A present ninetyThree, orderNinetyThree, or
 * clientNinetyThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order ninety-three, so a ninety-three intent would be ignored and the order would rest or
 * fill as a plain spot order. NinetyThree is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderNinetyThreeReason(
  ninetyThree?: unknown,
  orderNinetyThree?: unknown,
  clientNinetyThree?: unknown,
): string | null {
  if (present(ninetyThree)) {
    return "Order ninety-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderNinetyThree)) {
    return "Order ninety-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientNinetyThree)) {
    return "Client ninety-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
