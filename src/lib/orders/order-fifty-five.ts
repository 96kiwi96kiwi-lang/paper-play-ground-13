/** Refuse order-fifty-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fiftyFive, orderFiftyFive, or
 * clientFiftyFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order fifty-five, so a fifty-five intent would be ignored and the order would rest or
 * fill as a plain spot order. Fifty-five is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFiftyFiveReason(
  fiftyFive?: unknown,
  orderFiftyFive?: unknown,
  clientFiftyFive?: unknown,
): string | null {
  if (present(fiftyFive)) {
    return "Order fifty-five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFiftyFive)) {
    return "Order fifty-five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFiftyFive)) {
    return "Client fifty-five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
