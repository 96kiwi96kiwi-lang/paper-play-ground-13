import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderLeaningReason } from "@/lib/orders/order-leaning";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank leaning aliases pass", () => {
  expect(orderLeaningReason()).toBeNull();
  expect(orderLeaningReason(undefined, undefined, undefined)).toBeNull();
  expect(orderLeaningReason(null, null, null)).toBeNull();
  expect(orderLeaningReason(false, false, false)).toBeNull();
  expect(orderLeaningReason("", "  ", "")).toBeNull();
});

test("a present leaning alias is refused and does not halt", () => {
  expect(orderLeaningReason("hostile")).toBe(
    "Order leaning is not supported; the adapter would place a plain spot order",
  );
  expect(orderLeaningReason(1)).toBe(
    "Order leaning is not supported; the adapter would place a plain spot order",
  );
  expect(orderLeaningReason(undefined, "neutral")).toBe(
    "Order leaning alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderLeaningReason(undefined, undefined, "custom")).toBe(
    "Client leaning alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-leaning floor", () => {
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
    ["leaning", "Order leaning is not supported; the adapter would place a plain spot order"],
    ["orderLeaning", "Order leaning alias is not supported; the adapter would place a plain spot order"],
    ["clientLeaning", "Client leaning alias is not supported; the adapter would place a plain spot order"],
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
