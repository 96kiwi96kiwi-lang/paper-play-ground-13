/** Refuse order-one-hundred flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundred, orderOneHundred, or
 * clientOneHundred is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred, so a one-hundred intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundred is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredReason(
  oneHundred?: unknown,
  orderOneHundred?: unknown,
  clientOneHundred?: unknown,
): string | null {
  if (present(oneHundred)) {
    return "Order one-hundred is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundred)) {
    return "Order one-hundred alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundred)) {
    return "Client one-hundred alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
