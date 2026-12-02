import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderPropensityReason } from "@/lib/orders/order-propensity";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank propensity aliases pass", () => {
  expect(orderPropensityReason()).toBeNull();
  expect(orderPropensityReason(undefined, undefined, undefined)).toBeNull();
  expect(orderPropensityReason(null, null, null)).toBeNull();
  expect(orderPropensityReason(false, false, false)).toBeNull();
  expect(orderPropensityReason("", "  ", "")).toBeNull();
});

test("a present propensity alias is refused and does not halt", () => {
  expect(orderPropensityReason("hostile")).toBe(
    "Order propensity is not supported; the adapter would place a plain spot order",
  );
  expect(orderPropensityReason(1)).toBe(
    "Order propensity is not supported; the adapter would place a plain spot order",
  );
  expect(orderPropensityReason(undefined, "neutral")).toBe(
    "Order propensity alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderPropensityReason(undefined, undefined, "custom")).toBe(
    "Client propensity alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-propensity floor", () => {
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
    ["propensity", "Order propensity is not supported; the adapter would place a plain spot order"],
    ["orderPropensity", "Order propensity alias is not supported; the adapter would place a plain spot order"],
    ["clientPropensity", "Client propensity alias is not supported; the adapter would place a plain spot order"],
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
