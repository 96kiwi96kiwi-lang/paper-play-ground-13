import type { ExchangeAdapter } from "@/lib/exchange/types";
import type { RiskState } from "@/lib/risk";
import { orderFortyReason } from "./order-forty";

export class OrderManager {
  private seen: unknown[] = [];

  constructor(private adapter: ExchangeAdapter) {}

  seenOrders() {
    return this.seen;
  }

  async submit(
    order: Record<string, unknown> & { symbol: string; side: string; amount: number; type: string },
    riskState: RiskState,
  ): Promise<{ ok: boolean; reason?: string }> {
    const fortyReason = orderFortyReason(
      order.forty,
      order.orderForty,
      order.clientForty,
    );
    if (fortyReason) {
      return { ok: false, reason: fortyReason };
    }

    // Placeholder for other floors; real path would continue to adapter after all checks.
    this.seen.push(order);
    return { ok: true };
  }
}
