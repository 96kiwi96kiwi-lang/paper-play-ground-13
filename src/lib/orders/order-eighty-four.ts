/** Refuse order-eighty-four flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present eightyFour, orderEightyFour, or
 * clientEightyFour is refused: placeLimitOrder / placeMarketOrder do not set an
 * order eightyFour, so an eightyFour intent would be ignored and the order would rest or
 * fill as a plain spot order. EightyFour is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderEightyFourReason(
  eightyFour?: unknown,
  orderEightyFour?: unknown,
  clientEightyFour?: unknown,
): string | null {
  if (present(eightyFour)) {
    return "Order eighty-four is not supported; the adapter would place a plain spot order";
  }
  if (present(orderEightyFour)) {
    return "Order eighty-four alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientEightyFour)) {
    return "Client eighty-four alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
