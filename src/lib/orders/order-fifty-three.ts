/** Refuse order-fifty-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fiftyThree, orderFiftyThree, or
 * clientFiftyThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order fifty-three, so a fifty-three intent would be ignored and the order would rest or
 * fill as a plain spot order. Fifty-three is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFiftyThreeReason(
  fiftyThree?: unknown,
  orderFiftyThree?: unknown,
  clientFiftyThree?: unknown,
): string | null {
  if (present(fiftyThree)) {
    return "Order fifty-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFiftyThree)) {
    return "Order fifty-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFiftyThree)) {
    return "Client fifty-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
