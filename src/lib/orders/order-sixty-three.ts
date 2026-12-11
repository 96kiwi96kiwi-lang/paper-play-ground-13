/** Refuse order-sixty-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present sixtyThree, orderSixtyThree, or
 * clientSixtyThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order sixty-three, so a sixty-three intent would be ignored and the order would rest or
 * fill as a plain spot order. Sixty-three is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSixtyThreeReason(
  sixtyThree?: unknown,
  orderSixtyThree?: unknown,
  clientSixtyThree?: unknown,
): string | null {
  if (present(sixtyThree)) {
    return "Order sixty-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSixtyThree)) {
    return "Order sixty-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSixtyThree)) {
    return "Client sixty-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
