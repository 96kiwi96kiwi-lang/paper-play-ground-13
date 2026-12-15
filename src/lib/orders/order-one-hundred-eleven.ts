/** Refuse order-one-hundred-eleven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredEleven, orderOneHundredEleven, or
 * clientOneHundredEleven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-eleven, so a one-hundred-eleven intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredEleven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredElevenReason(
  oneHundredEleven?: unknown,
  orderOneHundredEleven?: unknown,
  clientOneHundredEleven?: unknown,
): string | null {
  if (present(oneHundredEleven)) {
    return "Order one-hundred-eleven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredEleven)) {
    return "Order one-hundred-eleven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredEleven)) {
    return "Client one-hundred-eleven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
