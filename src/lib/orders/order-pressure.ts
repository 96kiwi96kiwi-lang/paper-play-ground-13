/** Refuse order-pressure flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present pressure, orderPressure, or
 * clientPressure is refused: placeLimitOrder / placeMarketOrder do not set an
 * order pressure, so a pressure intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderPressureReason(
  pressure?: unknown,
  orderPressure?: unknown,
  clientPressure?: unknown,
): string | null {
  if (present(pressure)) {
    return "Order pressure is not supported; the adapter would place a plain spot order";
  }
  if (present(orderPressure)) {
    return "Order pressure alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientPressure)) {
    return "Client pressure alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
