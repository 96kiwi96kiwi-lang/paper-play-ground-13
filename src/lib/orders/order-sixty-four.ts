/** Refuse order-sixty-four flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present sixtyFour, orderSixtyFour, or
 * clientSixtyFour is refused: placeLimitOrder / placeMarketOrder do not set an
 * order sixty-four, so a sixty-four intent would be ignored and the order would rest or
 * fill as a plain spot order. Sixty-four is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSixtyFourReason(
  sixtyFour?: unknown,
  orderSixtyFour?: unknown,
  clientSixtyFour?: unknown,
): string | null {
  if (present(sixtyFour)) {
    return "Order sixty-four is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSixtyFour)) {
    return "Order sixty-four alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSixtyFour)) {
    return "Client sixty-four alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
