/** Refuse order-horror flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present horror, orderHorror, or
 * clientHorror is refused: placeLimitOrder / placeMarketOrder do not set an
 * order horror, so a horror intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderHorrorReason(
  horror?: unknown,
  orderHorror?: unknown,
  clientHorror?: unknown,
): string | null {
  if (present(horror)) {
    return "Order horror is not supported; the adapter would place a plain spot order";
  }
  if (present(orderHorror)) {
    return "Order horror alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientHorror)) {
    return "Client horror alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
