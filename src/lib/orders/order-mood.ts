/** Refuse order-mood flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present mood, orderMood, or
 * clientMood is refused: placeLimitOrder / placeMarketOrder do not set an
 * order mood, so a mood intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderMoodReason(
  mood?: unknown,
  orderMood?: unknown,
  clientMood?: unknown,
): string | null {
  if (present(mood)) {
    return "Order mood is not supported; the adapter would place a plain spot order";
  }
  if (present(orderMood)) {
    return "Order mood alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientMood)) {
    return "Client mood alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
