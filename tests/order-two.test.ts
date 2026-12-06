import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderTwoReason } from "@/lib/orders/order-two";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank two aliases pass", () => {
  expect(orderTwoReason()).toBeNull();
  expect(orderTwoReason(undefined, undefined, undefined)).toBeNull();
  expect(orderTwoReason(null, null, null)).toBeNull();
  expect(orderTwoReason(false, false, false)).toBeNull();
  expect(orderTwoReason("", "  ", "")).toBeNull();
});

test("a present two alias is refused and does not halt", () => {
  expect(orderTwoReason("high")).toBe(
    "Order two is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwoReason(2)).toBe(
    "Order two is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwoReason(undefined, "low")).toBe(
    "Order two alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderTwoReason(undefined, undefined, "custom")).toBe(
    "Client two alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-two floor", () => {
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
    ["two", "Order two is not supported; the adapter would place a plain spot order"],
    ["orderTwo", "Order two alias is not supported; the adapter would place a plain spot order"],
    ["clientTwo", "Client two alias is not supported; the adapter would place a plain spot order"],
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
