import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderTenReason } from "@/lib/orders/order-ten";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank ten aliases pass", () => {
  expect(orderTenReason()).toBeNull();
  expect(orderTenReason(undefined, undefined, undefined)).toBeNull();
  expect(orderTenReason(null, null, null)).toBeNull();
  expect(orderTenReason(false, false, false)).toBeNull();
  expect(orderTenReason("", "  ", "")).toBeNull();
});

test("a present ten alias is refused and does not halt", () => {
  expect(orderTenReason("high")).toBe(
    "Order ten is not supported; the adapter would place a plain spot order",
  );
  expect(orderTenReason(10)).toBe(
    "Order ten is not supported; the adapter would place a plain spot order",
  );
  expect(orderTenReason(undefined, "low")).toBe(
    "Order ten alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderTenReason(undefined, undefined, "custom")).toBe(
    "Client ten alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-ten floor", () => {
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
    ["ten", "Order ten is not supported; the adapter would place a plain spot order"],
    ["orderTen", "Order ten alias is not supported; the adapter would place a plain spot order"],
    ["clientTen", "Client ten alias is not supported; the adapter would place a plain spot order"],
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
