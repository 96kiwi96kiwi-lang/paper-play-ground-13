/** Refuse order-magnetism flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present magnetism, orderMagnetism, or
 * clientMagnetism is refused: placeLimitOrder / placeMarketOrder do not set an
 * order magnetism, so a magnetism intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderMagnetismReason(
  magnetism?: unknown,
  orderMagnetism?: unknown,
  clientMagnetism?: unknown,
): string | null {
  if (present(magnetism)) {
    return "Order magnetism is not supported; the adapter would place a plain spot order";
  }
  if (present(orderMagnetism)) {
    return "Order magnetism alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientMagnetism)) {
    return "Client magnetism alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
