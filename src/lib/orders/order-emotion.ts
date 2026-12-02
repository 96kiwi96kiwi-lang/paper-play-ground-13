/** Refuse order-emotion flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present emotion, orderEmotion, or
 * clientEmotion is refused: placeLimitOrder / placeMarketOrder do not set an
 * order emotion, so an emotion intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderEmotionReason(
  emotion?: unknown,
  orderEmotion?: unknown,
  clientEmotion?: unknown,
): string | null {
  if (present(emotion)) {
    return "Order emotion is not supported; the adapter would place a plain spot order";
  }
  if (present(orderEmotion)) {
    return "Order emotion alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientEmotion)) {
    return "Client emotion alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
