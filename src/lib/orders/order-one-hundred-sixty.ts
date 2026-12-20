/** Refuse order-one-hundred-sixty flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSixty, orderOneHundredSixty, or
 * clientOneHundredSixty is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-sixty, so a one-hundred-sixty intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSixty is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSixtyReason(
  oneHundredSixty?: unknown,
  orderOneHundredSixty?: unknown,
  clientOneHundredSixty?: unknown,
): string | null {
  if (present(oneHundredSixty)) {
    return "Order one-hundred-sixty is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSixty)) {
    return "Order one-hundred-sixty alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSixty)) {
    return "Client one-hundred-sixty alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
