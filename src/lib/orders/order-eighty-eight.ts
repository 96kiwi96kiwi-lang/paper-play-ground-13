/** Refuse order-eighty-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present eightyEight, orderEightyEight, or
 * clientEightyEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order eightyEight, so an eightyEight intent would be ignored and the order would rest or
 * fill as a plain spot order. EightyEight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderEightyEightReason(
  eightyEight?: unknown,
  orderEightyEight?: unknown,
  clientEightyEight?: unknown,
): string | null {
  if (present(eightyEight)) {
    return "Order eighty-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderEightyEight)) {
    return "Order eighty-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientEightyEight)) {
    return "Client eighty-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
