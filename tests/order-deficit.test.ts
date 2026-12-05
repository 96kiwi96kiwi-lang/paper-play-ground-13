import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderDeficitReason } from "@/lib/orders/order-deficit";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank deficit aliases pass", () => {
  expect(orderDeficitReason()).toBeNull();
  expect(orderDeficitReason(undefined, undefined, undefined)).toBeNull();
  expect(orderDeficitReason(null, null, null)).toBeNull();
  expect(orderDeficitReason(false, false, false)).toBeNull();
  expect(orderDeficitReason("", "  ", "")).toBeNull();
});

test("a present deficit alias is refused and does not halt", () => {
  expect(orderDeficitReason("high")).toBe(
    "Order deficit is not supported; the adapter would place a plain spot order",
  );
  expect(orderDeficitReason(1)).toBe(
    "Order deficit is not supported; the adapter would place a plain spot order",
  );
  expect(orderDeficitReason(undefined, "low")).toBe(
    "Order deficit alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderDeficitReason(undefined, undefined, "custom")).toBe(
    "Client deficit alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-deficit floor", () => {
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
    ["deficit", "Order deficit is not supported; the adapter would place a plain spot order"],
    ["orderDeficit", "Order deficit alias is not supported; the adapter would place a plain spot order"],
    ["clientDeficit", "Client deficit alias is not supported; the adapter would place a plain spot order"],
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
