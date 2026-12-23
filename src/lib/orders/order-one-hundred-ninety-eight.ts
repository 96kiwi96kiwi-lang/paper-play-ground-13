/** Refuse order-one-hundred-ninety-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredNinetyEight, orderOneHundredNinetyEight, or
 * clientOneHundredNinetyEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-ninety-eight, so a one-hundred-ninety-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredNinetyEight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredNinetyEightReason(
  oneHundredNinetyEight?: unknown,
  orderOneHundredNinetyEight?: unknown,
  clientOneHundredNinetyEight?: unknown,
): string | null {
  if (present(oneHundredNinetyEight)) {
    return "Order one-hundred-ninety-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredNinetyEight)) {
    return "Order one-hundred-ninety-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredNinetyEight)) {
    return "Client one-hundred-ninety-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
