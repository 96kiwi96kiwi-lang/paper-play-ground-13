/** Refuse order-sixty flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present sixty, orderSixty, or
 * clientSixty is refused: placeLimitOrder / placeMarketOrder do not set an
 * order sixty, so a sixty intent would be ignored and the order would rest or
 * fill as a plain spot order. Sixty is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSixtyReason(
  sixty?: unknown,
  orderSixty?: unknown,
  clientSixty?: unknown,
): string | null {
  if (present(sixty)) {
    return "Order sixty is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSixty)) {
    return "Order sixty alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSixty)) {
    return "Client sixty alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
