import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderWoundReason } from "@/lib/orders/order-wound";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank wound aliases pass", () => {
  expect(orderWoundReason()).toBeNull();
  expect(orderWoundReason(undefined, undefined, undefined)).toBeNull();
  expect(orderWoundReason(null, null, null)).toBeNull();
  expect(orderWoundReason(false, false, false)).toBeNull();
  expect(orderWoundReason("", "  ", "")).toBeNull();
});

test("a present wound alias is refused and does not halt", () => {
  expect(orderWoundReason("high")).toBe(
    "Order wound is not supported; the adapter would place a plain spot order",
  );
  expect(orderWoundReason(1)).toBe(
    "Order wound is not supported; the adapter would place a plain spot order",
  );
  expect(orderWoundReason(undefined, "low")).toBe(
    "Order wound alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderWoundReason(undefined, undefined, "custom")).toBe(
    "Client wound alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-wound floor", () => {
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
    ["wound", "Order wound is not supported; the adapter would place a plain spot order"],
    ["orderWound", "Order wound alias is not supported; the adapter would place a plain spot order"],
    ["clientWound", "Client wound alias is not supported; the adapter would place a plain spot order"],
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
