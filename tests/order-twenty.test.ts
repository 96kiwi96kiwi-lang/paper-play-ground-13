import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderTwentyReason } from "@/lib/orders/order-twenty";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank twenty aliases pass", () => {
  expect(orderTwentyReason()).toBeNull();
  expect(orderTwentyReason(undefined, undefined, undefined)).toBeNull();
  expect(orderTwentyReason(null, null, null)).toBeNull();
  expect(orderTwentyReason(false, false, false)).toBeNull();
  expect(orderTwentyReason("", "  ", "")).toBeNull();
});

test("a present twenty alias is refused and does not halt", () => {
  expect(orderTwentyReason("high")).toBe(
    "Order twenty is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyReason(20)).toBe(
    "Order twenty is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyReason(undefined, "low")).toBe(
    "Order twenty alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwentyReason(undefined, undefined, "custom")).toBe(
    "Client twenty alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-twenty floor", () => {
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
    ["twenty", "Order twenty is not supported; the adapter would place a plain spot order"],
    ["orderTwenty", "Order twenty alias is not supported; the adapter would place a plain spot order"],
    ["clientTwenty", "Client twenty alias is not supported; the adapter would place a plain spot order"],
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
        [field]: "custom",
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
