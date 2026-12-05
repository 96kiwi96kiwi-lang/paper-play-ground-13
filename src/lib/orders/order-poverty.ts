/** Refuse order-poverty flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present poverty, orderPoverty, or
 * clientPoverty is refused: placeLimitOrder / placeMarketOrder do not set an
 * order poverty, so a poverty intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderPovertyReason(
  poverty?: unknown,
  orderPoverty?: unknown,
  clientPoverty?: unknown,
): string | null {
  if (present(poverty)) {
    return "Order poverty is not supported; the adapter would place a plain spot order";
  }
  if (present(orderPoverty)) {
    return "Order poverty alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientPoverty)) {
    return "Client poverty alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
