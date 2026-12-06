/** Refuse order-four flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present four, orderFour, or
 * clientFour is refused: placeLimitOrder / placeMarketOrder do not set an
 * order four, so a four intent would be ignored and the order would rest or
 * fill as a plain spot order. Four is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFourReason(
  four?: unknown,
  orderFour?: unknown,
  clientFour?: unknown,
): string | null {
  if (present(four)) {
    return "Order four is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFour)) {
    return "Order four alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFour)) {
    return "Client four alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
