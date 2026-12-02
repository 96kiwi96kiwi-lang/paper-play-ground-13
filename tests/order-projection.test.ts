import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderProjectionReason } from "@/lib/orders/order-projection";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank projection aliases pass", () => {
  expect(orderProjectionReason()).toBeNull();
  expect(orderProjectionReason(undefined, undefined, undefined)).toBeNull();
  expect(orderProjectionReason(null, null, null)).toBeNull();
  expect(orderProjectionReason(false, false, false)).toBeNull();
  expect(orderProjectionReason("", "  ", "")).toBeNull();
});

test("a present projection alias is refused and does not halt", () => {
  expect(orderProjectionReason("forward")).toBe(
    "Order projection is not supported; the adapter would place a plain spot order",
  );
  expect(orderProjectionReason(1)).toBe(
    "Order projection is not supported; the adapter would place a plain spot order",
  );
  expect(orderProjectionReason(undefined, "standard")).toBe(
    "Order projection alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderProjectionReason(undefined, undefined, "custom")).toBe(
    "Client projection alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-projection floor", () => {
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
    ["projection", "Order projection is not supported; the adapter would place a plain spot order"],
    ["orderProjection", "Order projection alias is not supported; the adapter would place a plain spot order"],
    ["clientProjection", "Client projection alias is not supported; the adapter would place a plain spot order"],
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
