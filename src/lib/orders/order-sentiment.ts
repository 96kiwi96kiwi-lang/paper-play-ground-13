/** Refuse order-sentiment flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present sentiment, orderSentiment, or
 * clientSentiment is refused: placeLimitOrder / placeMarketOrder do not set an
 * order sentiment, so a sentiment intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSentimentReason(
  sentiment?: unknown,
  orderSentiment?: unknown,
  clientSentiment?: unknown,
): string | null {
  if (present(sentiment)) {
    return "Order sentiment is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSentiment)) {
    return "Order sentiment alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSentiment)) {
    return "Client sentiment alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
