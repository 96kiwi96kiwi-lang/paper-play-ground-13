/** Refuse order-layout flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present layout, orderLayout, or
 * clientLayout is refused: placeLimitOrder / placeMarketOrder do not set an
 * order layout, so a layout intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderLayoutReason(
  layout?: unknown,
  orderLayout?: unknown,
  clientLayout?: unknown,
): string | null {
  if (present(layout)) {
    return "Order layout is not supported; the adapter would place a plain spot order";
  }
  if (present(orderLayout)) {
    return "Order layout alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientLayout)) {
    return "Client layout alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
