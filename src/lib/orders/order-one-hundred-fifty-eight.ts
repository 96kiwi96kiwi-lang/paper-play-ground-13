/** Refuse order-one-hundred-fifty-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFiftyEight, orderOneHundredFiftyEight, or
 * clientOneHundredFiftyEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-fifty-eight, so a one-hundred-fifty-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFiftyEight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFiftyEightReason(
  oneHundredFiftyEight?: unknown,
  orderOneHundredFiftyEight?: unknown,
  clientOneHundredFiftyEight?: unknown,
): string | null {
  if (present(oneHundredFiftyEight)) {
    return "Order one-hundred-fifty-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFiftyEight)) {
    return "Order one-hundred-fifty-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFiftyEight)) {
    return "Client one-hundred-fifty-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
