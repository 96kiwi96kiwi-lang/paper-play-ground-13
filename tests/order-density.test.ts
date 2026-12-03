import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderDensityReason } from "@/lib/orders/order-density";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank density aliases pass", () => {
  expect(orderDensityReason()).toBeNull();
  expect(orderDensityReason(undefined, undefined, undefined)).toBeNull();
  expect(orderDensityReason(null, null, null)).toBeNull();
  expect(orderDensityReason(false, false, false)).toBeNull();
  expect(orderDensityReason("", "  ", "")).toBeNull();
});

test("a present density alias is refused and does not halt", () => {
  expect(orderDensityReason("high")).toBe(
    "Order density is not supported; the adapter would place a plain spot order",
  );
  expect(orderDensityReason(1)).toBe(
    "Order density is not supported; the adapter would place a plain spot order",
  );
  expect(orderDensityReason(undefined, "low")).toBe(
    "Order density alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderDensityReason(undefined, undefined, "custom")).toBe(
    "Client density alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-density floor", () => {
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
    ["density", "Order density is not supported; the adapter would place a plain spot order"],
    ["orderDensity", "Order density alias is not supported; the adapter would place a plain spot order"],
    ["clientDensity", "Client density alias is not supported; the adapter would place a plain spot order"],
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
