/** Refuse order-sixty-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present sixtyEight, orderSixtyEight, or
 * clientSixtyEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order sixty-eight, so a sixty-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. Sixty-eight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSixtyEightReason(
  sixtyEight?: unknown,
  orderSixtyEight?: unknown,
  clientSixtyEight?: unknown,
): string | null {
  if (present(sixtyEight)) {
    return "Order sixty-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSixtyEight)) {
    return "Order sixty-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSixtyEight)) {
    return "Client sixty-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
