import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderThirtyTwoReason } from "@/lib/orders/order-thirty-two";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank thirtyTwo aliases pass", () => {
  expect(orderThirtyTwoReason()).toBeNull();
  expect(orderThirtyTwoReason(undefined, undefined, undefined)).toBeNull();
  expect(orderThirtyTwoReason(null, null, null)).toBeNull();
  expect(orderThirtyTwoReason(false, false, false)).toBeNull();
  expect(orderThirtyTwoReason("", "  ", "")).toBeNull();
});

test("a present thirtyTwo alias is refused and does not halt", () => {
  expect(orderThirtyTwoReason("high")).toBe(
    "Order thirty-two is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyTwoReason(32)).toBe(
    "Order thirty-two is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyTwoReason(undefined, "low")).toBe(
    "Order thirty-two alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirtyTwoReason(undefined, undefined, "custom")).toBe(
    "Client thirty-two alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-thirty-two floor", () => {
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
    ["thirtyTwo", "Order thirty-two is not supported; the adapter would place a plain spot order"],
    ["orderThirtyTwo", "Order thirty-two alias is not supported; the adapter would place a plain spot order"],
    ["clientThirtyTwo", "Client thirty-two alias is not supported; the adapter would place a plain spot order"],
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
