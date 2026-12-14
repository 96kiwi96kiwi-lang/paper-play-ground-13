import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderNinetyThreeReason } from "@/lib/orders/order-ninety-three";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank ninety-three aliases pass", () => {
  expect(orderNinetyThreeReason()).toBeNull();
  expect(orderNinetyThreeReason(undefined, undefined, undefined)).toBeNull();
  expect(orderNinetyThreeReason(null, null, null)).toBeNull();
  expect(orderNinetyThreeReason(false, false, false)).toBeNull();
  expect(orderNinetyThreeReason("", "  ", "")).toBeNull();
});

test("a present ninety-three alias is refused and does not halt", () => {
  expect(orderNinetyThreeReason("high")).toBe(
    "Order ninety-three is not supported; the adapter would place a plain spot order",
  );
  expect(orderNinetyThreeReason(1)).toBe(
    "Order ninety-three is not supported; the adapter would place a plain spot order",
  );
  expect(orderNinetyThreeReason(undefined, "low")).toBe(
    "Order ninety-three alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderNinetyThreeReason(undefined, undefined, "custom")).toBe(
    "Client ninety-three alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-ninety-three floor", () => {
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
    ["ninetyThree", "Order ninety-three is not supported; the adapter would place a plain spot order"],
    ["orderNinetyThree", "Order ninety-three alias is not supported; the adapter would place a plain spot order"],
    ["clientNinetyThree", "Client ninety-three alias is not supported; the adapter would place a plain spot order"],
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
