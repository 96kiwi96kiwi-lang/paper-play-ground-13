/** Refuse order-harm flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present harm, orderHarm, or
 * clientHarm is refused: placeLimitOrder / placeMarketOrder do not set an
 * order harm, so a harm intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderHarmReason(
  harm?: unknown,
  orderHarm?: unknown,
  clientHarm?: unknown,
): string | null {
  if (present(harm)) {
    return "Order harm is not supported; the adapter would place a plain spot order";
  }
  if (present(orderHarm)) {
    return "Order harm alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientHarm)) {
    return "Client harm alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
