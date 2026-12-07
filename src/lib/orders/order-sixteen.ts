/** Refuse order-sixteen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present sixteen, orderSixteen, or
 * clientSixteen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order sixteen, so a sixteen intent would be ignored and the order would rest or
 * fill as a plain spot order. Sixteen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSixteenReason(
  sixteen?: unknown,
  orderSixteen?: unknown,
  clientSixteen?: unknown,
): string | null {
  if (present(sixteen)) {
    return "Order sixteen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSixteen)) {
    return "Order sixteen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSixteen)) {
    return "Client sixteen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
