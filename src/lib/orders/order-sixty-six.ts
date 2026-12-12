/** Refuse order-sixty-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present sixtySix, orderSixtySix, or
 * clientSixtySix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order sixty-six, so a sixty-six intent would be ignored and the order would rest or
 * fill as a plain spot order. Sixty-six is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSixtySixReason(
  sixtySix?: unknown,
  orderSixtySix?: unknown,
  clientSixtySix?: unknown,
): string | null {
  if (present(sixtySix)) {
    return "Order sixty-six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSixtySix)) {
    return "Order sixty-six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSixtySix)) {
    return "Client sixty-six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
