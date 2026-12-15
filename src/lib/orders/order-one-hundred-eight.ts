/** Refuse order-one-hundred-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredEight, orderOneHundredEight, or
 * clientOneHundredEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-eight, so a one-hundred-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredEight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredEightReason(
  oneHundredEight?: unknown,
  orderOneHundredEight?: unknown,
  clientOneHundredEight?: unknown,
): string | null {
  if (present(oneHundredEight)) {
    return "Order one-hundred-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredEight)) {
    return "Order one-hundred-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredEight)) {
    return "Client one-hundred-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
