/** Refuse order-one-hundred-twelve flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredTwelve, orderOneHundredTwelve, or
 * clientOneHundredTwelve is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-twelve, so a one-hundred-twelve intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredTwelve is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredTwelveReason(
  oneHundredTwelve?: unknown,
  orderOneHundredTwelve?: unknown,
  clientOneHundredTwelve?: unknown,
): string | null {
  if (present(oneHundredTwelve)) {
    return "Order one-hundred-twelve is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredTwelve)) {
    return "Order one-hundred-twelve alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredTwelve)) {
    return "Client one-hundred-twelve alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
