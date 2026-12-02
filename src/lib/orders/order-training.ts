/** Refuse order-training flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present training, orderTraining, or
 * clientTraining is refused: placeLimitOrder / placeMarketOrder do not set an
 * order training, so a training intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTrainingReason(
  training?: unknown,
  orderTraining?: unknown,
  clientTraining?: unknown,
): string | null {
  if (present(training)) {
    return "Order training is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTraining)) {
    return "Order training alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTraining)) {
    return "Client training alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
