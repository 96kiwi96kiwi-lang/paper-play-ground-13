/** Refuse order-viewpoint flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present viewpoint, orderViewpoint, or
 * clientViewpoint is refused: placeLimitOrder / placeMarketOrder do not set an
 * order viewpoint, so a viewpoint intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderViewpointReason(
  viewpoint?: unknown,
  orderViewpoint?: unknown,
  clientViewpoint?: unknown,
): string | null {
  if (present(viewpoint)) {
    return "Order viewpoint is not supported; the adapter would place a plain spot order";
  }
  if (present(orderViewpoint)) {
    return "Order viewpoint alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientViewpoint)) {
    return "Client viewpoint alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
