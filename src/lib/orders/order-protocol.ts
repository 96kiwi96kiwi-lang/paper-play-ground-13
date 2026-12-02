/** Refuse order-protocol flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present protocol, orderProtocol, or
 * clientProtocol is refused: placeLimitOrder / placeMarketOrder do not set an
 * order protocol, so a protocol intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderProtocolReason(
  protocol?: unknown,
  orderProtocol?: unknown,
  clientProtocol?: unknown,
): string | null {
  if (present(protocol)) {
    return "Order protocol is not supported; the adapter would place a plain spot order";
  }
  if (present(orderProtocol)) {
    return "Order protocol alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientProtocol)) {
    return "Client protocol alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
