/** Refuse order-system flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present system, orderSystem, or
 * clientSystem is refused: placeLimitOrder / placeMarketOrder do not set an
 * order system, so a system intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSystemReason(
  system?: unknown,
  orderSystem?: unknown,
  clientSystem?: unknown,
): string | null {
  if (present(system)) {
    return "Order system is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSystem)) {
    return "Order system alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSystem)) {
    return "Client system alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
