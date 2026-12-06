import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderThreeReason } from "@/lib/orders/order-three";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank three aliases pass", () => {
  expect(orderThreeReason()).toBeNull();
  expect(orderThreeReason(undefined, undefined, undefined)).toBeNull();
  expect(orderThreeReason(null, null, null)).toBeNull();
  expect(orderThreeReason(false, false, false)).toBeNull();
  expect(orderThreeReason("", "  ", "")).toBeNull();
});

test("a present three alias is refused and does not halt", () => {
  expect(orderThreeReason("high")).toBe(
    "Order three is not supported; the adapter would place a plain spot order",
  );
  expect(orderThreeReason(3)).toBe(
    "Order three is not supported; the adapter would place a plain spot order",
  );
  expect(orderThreeReason(undefined, "low")).toBe(
    "Order three alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderThreeReason(undefined, undefined, "custom")).toBe(
    "Client three alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-three floor", () => {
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
    ["three", "Order three is not supported; the adapter would place a plain spot order"],
    ["orderThree", "Order three alias is not supported; the adapter would place a plain spot order"],
    ["clientThree", "Client three alias is not supported; the adapter would place a plain spot order"],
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
