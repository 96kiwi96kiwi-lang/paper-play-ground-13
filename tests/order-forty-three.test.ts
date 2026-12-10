import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderFortyThreeReason } from "@/lib/orders/order-forty-three";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank forty-three aliases pass", () => {
  expect(orderFortyThreeReason()).toBeNull();
  expect(orderFortyThreeReason(undefined, undefined, undefined)).toBeNull();
  expect(orderFortyThreeReason(null, null, null)).toBeNull();
  expect(orderFortyThreeReason(false, false, false)).toBeNull();
  expect(orderFortyThreeReason("", "  ", "")).toBeNull();
});

test("a present forty-three alias is refused and does not halt", () => {
  expect(orderFortyThreeReason("high")).toBe(
    "Order forty-three is not supported; the adapter would place a plain spot order",
  );
  expect(orderFortyThreeReason(43)).toBe(
    "Order forty-three is not supported; the adapter would place a plain spot order",
  );
  expect(orderFortyThreeReason(undefined, "low")).toBe(
    "Order forty-three alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderFortyThreeReason(undefined, undefined, "custom")).toBe(
    "Client forty-three alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-forty-three floor", () => {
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
    ["fortyThree", "Order forty-three is not supported; the adapter would place a plain spot order"],
    ["orderFortyThree", "Order forty-three alias is not supported; the adapter would place a plain spot order"],
    ["clientFortyThree", "Client forty-three alias is not supported; the adapter would place a plain spot order"],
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
