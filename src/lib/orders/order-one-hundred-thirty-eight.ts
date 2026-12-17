/** Refuse order-one-hundred-thirty-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredThirtyEight, orderOneHundredThirtyEight, or
 * clientOneHundredThirtyEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-thirty-eight, so a one-hundred-thirty-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredThirtyEight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredThirtyEightReason(
  oneHundredThirtyEight?: unknown,
  orderOneHundredThirtyEight?: unknown,
  clientOneHundredThirtyEight?: unknown,
): string | null {
  if (present(oneHundredThirtyEight)) {
    return "Order one-hundred-thirty-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredThirtyEight)) {
    return "Order one-hundred-thirty-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredThirtyEight)) {
    return "Client one-hundred-thirty-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
