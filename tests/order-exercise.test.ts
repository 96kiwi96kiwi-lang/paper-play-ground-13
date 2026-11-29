import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderExerciseReason } from "@/lib/orders/order-exercise";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank exercise aliases pass", () => {
  expect(orderExerciseReason()).toBeNull();
  expect(orderExerciseReason(undefined, undefined, undefined)).toBeNull();
  expect(orderExerciseReason(null, null, null)).toBeNull();
  expect(orderExerciseReason(false, false, false)).toBeNull();
  expect(orderExerciseReason("", "  ", "")).toBeNull();
});

test("a present exercise alias is refused and does not halt", () => {
  expect(orderExerciseReason("daily")).toBe(
    "Order exercise is not supported; the adapter would place a plain spot order",
  );
  expect(orderExerciseReason(1)).toBe(
    "Order exercise is not supported; the adapter would place a plain spot order",
  );
  expect(orderExerciseReason(undefined, "standard")).toBe(
    "Order exercise alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderExerciseReason(undefined, undefined, "custom")).toBe(
    "Client exercise alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-exercise floor", () => {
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
    ["exercise", "Order exercise is not supported; the adapter would place a plain spot order"],
    ["orderExercise", "Order exercise alias is not supported; the adapter would place a plain spot order"],
    ["clientExercise", "Client exercise alias is not supported; the adapter would place a plain spot order"],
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
