/** Refuse order-technique flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present technique, orderTechnique, or
 * clientTechnique is refused: placeLimitOrder / placeMarketOrder do not set an
 * order technique, so a technique intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTechniqueReason(
  technique?: unknown,
  orderTechnique?: unknown,
  clientTechnique?: unknown,
): string | null {
  if (present(technique)) {
    return "Order technique is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTechnique)) {
    return "Order technique alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTechnique)) {
    return "Client technique alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
