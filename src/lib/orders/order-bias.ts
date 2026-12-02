/** Refuse order-bias flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present bias, orderBias, or
 * clientBias is refused: placeLimitOrder / placeMarketOrder do not set an
 * order bias, so a bias intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderBiasReason(
  bias?: unknown,
  orderBias?: unknown,
  clientBias?: unknown,
): string | null {
  if (present(bias)) {
    return "Order bias is not supported; the adapter would place a plain spot order";
  }
  if (present(orderBias)) {
    return "Order bias alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientBias)) {
    return "Client bias alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
