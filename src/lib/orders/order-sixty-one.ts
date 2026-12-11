/** Refuse order-sixty-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present sixtyOne, orderSixtyOne, or
 * clientSixtyOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order sixty-one, so a sixty-one intent would be ignored and the order would rest or
 * fill as a plain spot order. Sixty-one is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSixtyOneReason(
  sixtyOne?: unknown,
  orderSixtyOne?: unknown,
  clientSixtyOne?: unknown,
): string | null {
  if (present(sixtyOne)) {
    return "Order sixty-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSixtyOne)) {
    return "Order sixty-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSixtyOne)) {
    return "Client sixty-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
