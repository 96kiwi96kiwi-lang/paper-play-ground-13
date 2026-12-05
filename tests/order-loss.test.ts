import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderLossReason } from "@/lib/orders/order-loss";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank loss aliases pass", () => {
  expect(orderLossReason()).toBeNull();
  expect(orderLossReason(undefined, undefined, undefined)).toBeNull();
  expect(orderLossReason(null, null, null)).toBeNull();
  expect(orderLossReason(false, false, false)).toBeNull();
  expect(orderLossReason("", "  ", "")).toBeNull();
});

test("a present loss alias is refused and does not halt", () => {
  expect(orderLossReason("high")).toBe(
    "Order loss is not supported; the adapter would place a plain spot order",
  );
  expect(orderLossReason(1)).toBe(
    "Order loss is not supported; the adapter would place a plain spot order",
  );
  expect(orderLossReason(undefined, "low")).toBe(
    "Order loss alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderLossReason(undefined, undefined, "custom")).toBe(
    "Client loss alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-loss floor", () => {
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
    ["loss", "Order loss is not supported; the adapter would place a plain spot order"],
    ["orderLoss", "Order loss alias is not supported; the adapter would place a plain spot order"],
    ["clientLoss", "Client loss alias is not supported; the adapter would place a plain spot order"],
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
