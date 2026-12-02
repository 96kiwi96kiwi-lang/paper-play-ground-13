import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderSystemReason } from "@/lib/orders/order-system";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank system aliases pass", () => {
  expect(orderSystemReason()).toBeNull();
  expect(orderSystemReason(undefined, undefined, undefined)).toBeNull();
  expect(orderSystemReason(null, null, null)).toBeNull();
  expect(orderSystemReason(false, false, false)).toBeNull();
  expect(orderSystemReason("", "  ", "")).toBeNull();
});

test("a present system alias is refused and does not halt", () => {
  expect(orderSystemReason("hierarchical")).toBe(
    "Order system is not supported; the adapter would place a plain spot order",
  );
  expect(orderSystemReason(1)).toBe(
    "Order system is not supported; the adapter would place a plain spot order",
  );
  expect(orderSystemReason(undefined, "balanced")).toBe(
    "Order system alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderSystemReason(undefined, undefined, "custom")).toBe(
    "Client system alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-system floor", () => {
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
    ["system", "Order system is not supported; the adapter would place a plain spot order"],
    ["orderSystem", "Order system alias is not supported; the adapter would place a plain spot order"],
    ["clientSystem", "Client system alias is not supported; the adapter would place a plain spot order"],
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
        [field]: "hierarchical",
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
