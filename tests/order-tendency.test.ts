import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderTendencyReason } from "@/lib/orders/order-tendency";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank tendency aliases pass", () => {
  expect(orderTendencyReason()).toBeNull();
  expect(orderTendencyReason(undefined, undefined, undefined)).toBeNull();
  expect(orderTendencyReason(null, null, null)).toBeNull();
  expect(orderTendencyReason(false, false, false)).toBeNull();
  expect(orderTendencyReason("", "  ", "")).toBeNull();
});

test("a present tendency alias is refused and does not halt", () => {
  expect(orderTendencyReason("hostile")).toBe(
    "Order tendency is not supported; the adapter would place a plain spot order",
  );
  expect(orderTendencyReason(1)).toBe(
    "Order tendency is not supported; the adapter would place a plain spot order",
  );
  expect(orderTendencyReason(undefined, "neutral")).toBe(
    "Order tendency alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderTendencyReason(undefined, undefined, "custom")).toBe(
    "Client tendency alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-tendency floor", () => {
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
    ["tendency", "Order tendency is not supported; the adapter would place a plain spot order"],
    ["orderTendency", "Order tendency alias is not supported; the adapter would place a plain spot order"],
    ["clientTendency", "Client tendency alias is not supported; the adapter would place a plain spot order"],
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
