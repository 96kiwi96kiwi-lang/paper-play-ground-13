import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderProtocolReason } from "@/lib/orders/order-protocol";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank protocol aliases pass", () => {
  expect(orderProtocolReason()).toBeNull();
  expect(orderProtocolReason(undefined, undefined, undefined)).toBeNull();
  expect(orderProtocolReason(null, null, null)).toBeNull();
  expect(orderProtocolReason(false, false, false)).toBeNull();
  expect(orderProtocolReason("", "  ", "")).toBeNull();
});

test("a present protocol alias is refused and does not halt", () => {
  expect(orderProtocolReason("post-only")).toBe(
    "Order protocol is not supported; the adapter would place a plain spot order",
  );
  expect(orderProtocolReason(1)).toBe(
    "Order protocol is not supported; the adapter would place a plain spot order",
  );
  expect(orderProtocolReason(undefined, "reduce-only")).toBe(
    "Order protocol alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderProtocolReason(undefined, undefined, "custom")).toBe(
    "Client protocol alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-protocol floor", () => {
  const riskState: RiskState = {
    portfolioValue: 10_000,
    cash: 10_000,
    openPositionsCount: 0,
    dailyPnlPct: 0,
    drawdownPct: 0,
    losingStreak: 0,
    cooldownUntil: null,
    haltReason: null,
  };

  it.each([
    ["protocol", "Order protocol is not supported; the adapter would place a plain spot order"],
    ["orderProtocol", "Order protocol alias is not supported; the adapter would place a plain spot order"],
    ["clientProtocol", "Client protocol alias is not supported; the adapter would place a plain spot order"],
  ] as const)("refuses a present %s before the adapter", async (field, reason) => {
    const placeMarketOrder = vi.fn();
    const placeLimitOrder = vi.fn();
    const adapter = {
      name: "paper",
      placeMarketOrder,
      placeLimitOrder,
    } as unknown as ExchangeAdapter;
    const manager = new OrderManager(adapter);

    const result = await manager.submit(
      {
        symbol: "BTC/USDT",
        side: "buy",
        amount: 0.01,
        type: "market",
        [field]: "post-only",
      },
      riskState,
    );

    expect(result.ok).toBe(false);
    expect(result.reason).toBe(reason);
    expect(placeMarketOrder).not.toHaveBeenCalled();
    expect(placeLimitOrder).not.toHaveBeenCalled();
    expect(manager.seenOrders()).toEqual([]);
    expect(riskState.haltReason).toBeNull();
  });
});
