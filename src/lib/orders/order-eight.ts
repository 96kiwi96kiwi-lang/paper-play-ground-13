/** Refuse order-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present eight, orderEight, or
 * clientEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order eight, so an eight intent would be ignored and the order would rest or
 * fill as a plain spot order. Eight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderEightReason(
  eight?: unknown,
  orderEight?: unknown,
  clientEight?: unknown,
): string | null {
  if (present(eight)) {
    return "Order eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderEight)) {
    return "Order eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientEight)) {
    return "Client eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
