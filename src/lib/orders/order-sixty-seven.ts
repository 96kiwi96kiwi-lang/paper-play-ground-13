/** Refuse order-sixty-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present sixtySeven, orderSixtySeven, or
 * clientSixtySeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order sixty-seven, so a sixty-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. Sixty-seven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSixtySevenReason(
  sixtySeven?: unknown,
  orderSixtySeven?: unknown,
  clientSixtySeven?: unknown,
): string | null {
  if (present(sixtySeven)) {
    return "Order sixty-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSixtySeven)) {
    return "Order sixty-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSixtySeven)) {
    return "Client sixty-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
