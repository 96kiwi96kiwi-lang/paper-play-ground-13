/** Refuse order-aspect flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present aspect, orderAspect, or
 * clientAspect is refused: placeLimitOrder / placeMarketOrder do not set an
 * order aspect, so an aspect intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderAspectReason(
  aspect?: unknown,
  orderAspect?: unknown,
  clientAspect?: unknown,
): string | null {
  if (present(aspect)) {
    return "Order aspect is not supported; the adapter would place a plain spot order";
  }
  if (present(orderAspect)) {
    return "Order aspect alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientAspect)) {
    return "Client aspect alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
