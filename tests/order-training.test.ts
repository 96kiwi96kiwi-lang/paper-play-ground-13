import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderTrainingReason } from "@/lib/orders/order-training";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank training aliases pass", () => {
  expect(orderTrainingReason()).toBeNull();
  expect(orderTrainingReason(undefined, undefined, undefined)).toBeNull();
  expect(orderTrainingReason(null, null, null)).toBeNull();
  expect(orderTrainingReason(false, false, false)).toBeNull();
  expect(orderTrainingReason("", "  ", "")).toBeNull();
});

test("a present training alias is refused and does not halt", () => {
  expect(orderTrainingReason("daily")).toBe(
    "Order training is not supported; the adapter would place a plain spot order",
  );
  expect(orderTrainingReason(1)).toBe(
    "Order training is not supported; the adapter would place a plain spot order",
  );
  expect(orderTrainingReason(undefined, "standard")).toBe(
    "Order training alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderTrainingReason(undefined, undefined, "custom")).toBe(
    "Client training alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-training floor", () => {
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
    ["training", "Order training is not supported; the adapter would place a plain spot order"],
    ["orderTraining", "Order training alias is not supported; the adapter would place a plain spot order"],
    ["clientTraining", "Client training alias is not supported; the adapter would place a plain spot order"],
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
