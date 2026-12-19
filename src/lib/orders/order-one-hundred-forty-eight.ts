/** Refuse order-one-hundred-forty-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFortyEight, orderOneHundredFortyEight, or
 * clientOneHundredFortyEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-forty-eight, so a one-hundred-forty-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFortyEight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFortyEightReason(
  oneHundredFortyEight?: unknown,
  orderOneHundredFortyEight?: unknown,
  clientOneHundredFortyEight?: unknown,
): string | null {
  if (present(oneHundredFortyEight)) {
    return "Order one-hundred-forty-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFortyEight)) {
    return "Order one-hundred-forty-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFortyEight)) {
    return "Client one-hundred-forty-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
