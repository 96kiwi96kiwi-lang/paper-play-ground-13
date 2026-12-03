/** Refuse order-volume flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present volume, orderVolume, or
 * clientVolume is refused: placeLimitOrder / placeMarketOrder do not set an
 * order volume, so a volume intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderVolumeReason(
  volume?: unknown,
  orderVolume?: unknown,
  clientVolume?: unknown,
): string | null {
  if (present(volume)) {
    return "Order volume is not supported; the adapter would place a plain spot order";
  }
  if (present(orderVolume)) {
    return "Order volume alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientVolume)) {
    return "Client volume alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
