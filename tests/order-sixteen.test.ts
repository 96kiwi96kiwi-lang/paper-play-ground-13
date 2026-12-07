import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderSixteenReason } from "@/lib/orders/order-sixteen";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank sixteen aliases pass", () => {
  expect(orderSixteenReason()).toBeNull();
  expect(orderSixteenReason(undefined, undefined, undefined)).toBeNull();
  expect(orderSixteenReason(null, null, null)).toBeNull();
  expect(orderSixteenReason(false, false, false)).toBeNull();
  expect(orderSixteenReason("", "  ", "")).toBeNull();
});

test("a present sixteen alias is refused and does not halt", () => {
  expect(orderSixteenReason("high")).toBe(
    "Order sixteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderSixteenReason(16)).toBe(
    "Order sixteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderSixteenReason(undefined, "low")).toBe(
    "Order sixteen alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderSixteenReason(undefined, undefined, "custom")).toBe(
    "Client sixteen alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-sixteen floor", () => {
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
    ["sixteen", "Order sixteen is not supported; the adapter would place a plain spot order"],
    ["orderSixteen", "Order sixteen alias is not supported; the adapter would place a plain spot order"],
    ["clientSixteen", "Client sixteen alias is not supported; the adapter would place a plain spot order"],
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
