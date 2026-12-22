/** Refuse order-one-hundred-eighty-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredEightyEight, orderOneHundredEightyEight, or
 * clientOneHundredEightyEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-eighty-eight, so a one-hundred-eighty-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredEightyEight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredEightyEightReason(
  oneHundredEightyEight?: unknown,
  orderOneHundredEightyEight?: unknown,
  clientOneHundredEightyEight?: unknown,
): string | null {
  if (present(oneHundredEightyEight)) {
    return "Order one-hundred-eighty-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredEightyEight)) {
    return "Order one-hundred-eighty-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredEightyEight)) {
    return "Client one-hundred-eighty-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
