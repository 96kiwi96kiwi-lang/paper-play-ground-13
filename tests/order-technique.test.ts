import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderTechniqueReason } from "@/lib/orders/order-technique";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank technique aliases pass", () => {
  expect(orderTechniqueReason()).toBeNull();
  expect(orderTechniqueReason(undefined, undefined, undefined)).toBeNull();
  expect(orderTechniqueReason(null, null, null)).toBeNull();
  expect(orderTechniqueReason(false, false, false)).toBeNull();
  expect(orderTechniqueReason("", "  ", "")).toBeNull();
});

test("a present technique alias is refused and does not halt", () => {
  expect(orderTechniqueReason("post-only")).toBe(
    "Order technique is not supported; the adapter would place a plain spot order",
  );
  expect(orderTechniqueReason(1)).toBe(
    "Order technique is not supported; the adapter would place a plain spot order",
  );
  expect(orderTechniqueReason(undefined, "reduce-only")).toBe(
    "Order technique alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderTechniqueReason(undefined, undefined, "custom")).toBe(
    "Client technique alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-technique floor", () => {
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
    ["technique", "Order technique is not supported; the adapter would place a plain spot order"],
    ["orderTechnique", "Order technique alias is not supported; the adapter would place a plain spot order"],
    ["clientTechnique", "Client technique alias is not supported; the adapter would place a plain spot order"],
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
