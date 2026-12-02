/** Refuse order-propensity flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present propensity, orderPropensity, or
 * clientPropensity is refused: placeLimitOrder / placeMarketOrder do not set an
 * order propensity, so a propensity intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderPropensityReason(
  propensity?: unknown,
  orderPropensity?: unknown,
  clientPropensity?: unknown,
): string | null {
  if (present(propensity)) {
    return "Order propensity is not supported; the adapter would place a plain spot order";
  }
  if (present(orderPropensity)) {
    return "Order propensity alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientPropensity)) {
    return "Client propensity alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
