/** Refuse order-sixty-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present sixtyTwo, orderSixtyTwo, or
 * clientSixtyTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order sixty-two, so a sixty-two intent would be ignored and the order would rest or
 * fill as a plain spot order. Sixty-two is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSixtyTwoReason(
  sixtyTwo?: unknown,
  orderSixtyTwo?: unknown,
  clientSixtyTwo?: unknown,
): string | null {
  if (present(sixtyTwo)) {
    return "Order sixty-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSixtyTwo)) {
    return "Order sixty-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSixtyTwo)) {
    return "Client sixty-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
