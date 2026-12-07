import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderEighteenReason } from "@/lib/orders/order-eighteen";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank eighteen aliases pass", () => {
  expect(orderEighteenReason()).toBeNull();
  expect(orderEighteenReason(undefined, undefined, undefined)).toBeNull();
  expect(orderEighteenReason(null, null, null)).toBeNull();
  expect(orderEighteenReason(false, false, false)).toBeNull();
  expect(orderEighteenReason("", "  ", "")).toBeNull();
});

test("a present eighteen alias is refused and does not halt", () => {
  expect(orderEighteenReason("high")).toBe(
    "Order eighteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderEighteenReason(18)).toBe(
    "Order eighteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderEighteenReason(undefined, "low")).toBe(
    "Order eighteen alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderEighteenReason(undefined, undefined, "custom")).toBe(
    "Client eighteen alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-eighteen floor", () => {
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
    ["eighteen", "Order eighteen is not supported; the adapter would place a plain spot order"],
    ["orderEighteen", "Order eighteen alias is not supported; the adapter would place a plain spot order"],
    ["clientEighteen", "Client eighteen alias is not supported; the adapter would place a plain spot order"],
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
