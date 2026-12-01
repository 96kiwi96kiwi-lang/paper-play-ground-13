/** Refuse order-opinion flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present opinion, orderOpinion, or
 * clientOpinion is refused: placeLimitOrder / placeMarketOrder do not set an
 * order opinion, so an opinion intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOpinionReason(
  opinion?: unknown,
  orderOpinion?: unknown,
  clientOpinion?: unknown,
): string | null {
  if (present(opinion)) {
    return "Order opinion is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOpinion)) {
    return "Order opinion alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOpinion)) {
    return "Client opinion alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
