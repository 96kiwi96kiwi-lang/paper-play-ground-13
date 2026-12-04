import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderTerrorReason } from "@/lib/orders/order-terror";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank terror aliases pass", () => {
  expect(orderTerrorReason()).toBeNull();
  expect(orderTerrorReason(undefined, undefined, undefined)).toBeNull();
  expect(orderTerrorReason(null, null, null)).toBeNull();
  expect(orderTerrorReason(false, false, false)).toBeNull();
  expect(orderTerrorReason("", "  ", "")).toBeNull();
});

test("a present terror alias is refused and does not halt", () => {
  expect(orderTerrorReason("high")).toBe(
    "Order terror is not supported; the adapter would place a plain spot order",
  );
  expect(orderTerrorReason(1)).toBe(
    "Order terror is not supported; the adapter would place a plain spot order",
  );
  expect(orderTerrorReason(undefined, "low")).toBe(
    "Order terror alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderTerrorReason(undefined, undefined, "custom")).toBe(
    "Client terror alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-terror floor", () => {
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
    ["terror", "Order terror is not supported; the adapter would place a plain spot order"],
    ["orderTerror", "Order terror alias is not supported; the adapter would place a plain spot order"],
    ["clientTerror", "Client terror alias is not supported; the adapter would place a plain spot order"],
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
