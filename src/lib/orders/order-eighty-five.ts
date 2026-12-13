/** Refuse order-eighty-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present eightyFive, orderEightyFive, or
 * clientEightyFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order eightyFive, so an eightyFive intent would be ignored and the order would rest or
 * fill as a plain spot order. EightyFive is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderEightyFiveReason(
  eightyFive?: unknown,
  orderEightyFive?: unknown,
  clientEightyFive?: unknown,
): string | null {
  if (present(eightyFive)) {
    return "Order eighty-five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderEightyFive)) {
    return "Order eighty-five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientEightyFive)) {
    return "Client eighty-five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
