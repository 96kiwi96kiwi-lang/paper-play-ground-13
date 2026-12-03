import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderStressReason } from "@/lib/orders/order-stress";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank stress aliases pass", () => {
  expect(orderStressReason()).toBeNull();
  expect(orderStressReason(undefined, undefined, undefined)).toBeNull();
  expect(orderStressReason(null, null, null)).toBeNull();
  expect(orderStressReason(false, false, false)).toBeNull();
  expect(orderStressReason("", "  ", "")).toBeNull();
});

test("a present stress alias is refused and does not halt", () => {
  expect(orderStressReason("high")).toBe(
    "Order stress is not supported; the adapter would place a plain spot order",
  );
  expect(orderStressReason(1)).toBe(
    "Order stress is not supported; the adapter would place a plain spot order",
  );
  expect(orderStressReason(undefined, "low")).toBe(
    "Order stress alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderStressReason(undefined, undefined, "custom")).toBe(
    "Client stress alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-stress floor", () => {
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
    ["stress", "Order stress is not supported; the adapter would place a plain spot order"],
    ["orderStress", "Order stress alias is not supported; the adapter would place a plain spot order"],
    ["clientStress", "Client stress alias is not supported; the adapter would place a plain spot order"],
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
