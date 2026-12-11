/** Refuse order-fifty-four flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fiftyFour, orderFiftyFour, or
 * clientFiftyFour is refused: placeLimitOrder / placeMarketOrder do not set an
 * order fifty-four, so a fifty-four intent would be ignored and the order would rest or
 * fill as a plain spot order. Fifty-four is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFiftyFourReason(
  fiftyFour?: unknown,
  orderFiftyFour?: unknown,
  clientFiftyFour?: unknown,
): string | null {
  if (present(fiftyFour)) {
    return "Order fifty-four is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFiftyFour)) {
    return "Order fifty-four alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFiftyFour)) {
    return "Client fifty-four alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
