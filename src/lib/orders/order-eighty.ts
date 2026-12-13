/** Refuse order-eighty flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present eighty, orderEighty, or
 * clientEighty is refused: placeLimitOrder / placeMarketOrder do not set an
 * order eighty, so an eighty intent would be ignored and the order would rest or
 * fill as a plain spot order. Eighty is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderEightyReason(
  eighty?: unknown,
  orderEighty?: unknown,
  clientEighty?: unknown,
): string | null {
  if (present(eighty)) {
    return "Order eighty is not supported; the adapter would place a plain spot order";
  }
  if (present(orderEighty)) {
    return "Order eighty alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientEighty)) {
    return "Client eighty alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
