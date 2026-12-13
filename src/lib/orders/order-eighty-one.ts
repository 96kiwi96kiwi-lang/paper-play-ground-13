/** Refuse order-eighty-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present eightyOne, orderEightyOne, or
 * clientEightyOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order eightyOne, so an eightyOne intent would be ignored and the order would rest or
 * fill as a plain spot order. EightyOne is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderEightyOneReason(
  eightyOne?: unknown,
  orderEightyOne?: unknown,
  clientEightyOne?: unknown,
): string | null {
  if (present(eightyOne)) {
    return "Order eighty-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderEightyOne)) {
    return "Order eighty-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientEightyOne)) {
    return "Client eighty-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
