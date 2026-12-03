/** Refuse order-mass flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present mass, orderMass, or
 * clientMass is refused: placeLimitOrder / placeMarketOrder do not set an
 * order mass, so a mass intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderMassReason(
  mass?: unknown,
  orderMass?: unknown,
  clientMass?: unknown,
): string | null {
  if (present(mass)) {
    return "Order mass is not supported; the adapter would place a plain spot order";
  }
  if (present(orderMass)) {
    return "Order mass alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientMass)) {
    return "Client mass alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
