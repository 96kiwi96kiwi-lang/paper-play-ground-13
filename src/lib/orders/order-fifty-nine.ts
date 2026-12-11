/** Refuse order-fifty-nine flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fiftyNine, orderFiftyNine, or
 * clientFiftyNine is refused: placeLimitOrder / placeMarketOrder do not set an
 * order fifty-nine, so a fifty-nine intent would be ignored and the order would rest or
 * fill as a plain spot order. Fifty-nine is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFiftyNineReason(
  fiftyNine?: unknown,
  orderFiftyNine?: unknown,
  clientFiftyNine?: unknown,
): string | null {
  if (present(fiftyNine)) {
    return "Order fifty-nine is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFiftyNine)) {
    return "Order fifty-nine alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFiftyNine)) {
    return "Client fifty-nine alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
