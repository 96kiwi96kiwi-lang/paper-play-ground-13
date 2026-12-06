/** Refuse order-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present five, orderFive, or
 * clientFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order five, so a five intent would be ignored and the order would rest or
 * fill as a plain spot order. Five is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFiveReason(
  five?: unknown,
  orderFive?: unknown,
  clientFive?: unknown,
): string | null {
  if (present(five)) {
    return "Order five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFive)) {
    return "Order five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFive)) {
    return "Client five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
