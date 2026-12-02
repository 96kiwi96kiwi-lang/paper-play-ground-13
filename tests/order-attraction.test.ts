import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderAttractionReason } from "@/lib/orders/order-attraction";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank attraction aliases pass", () => {
  expect(orderAttractionReason()).toBeNull();
  expect(orderAttractionReason(undefined, undefined, undefined)).toBeNull();
  expect(orderAttractionReason(null, null, null)).toBeNull();
  expect(orderAttractionReason(false, false, false)).toBeNull();
  expect(orderAttractionReason("", "  ", "")).toBeNull();
});

test("a present attraction alias is refused and does not halt", () => {
  expect(orderAttractionReason("hostile")).toBe(
    "Order attraction is not supported; the adapter would place a plain spot order",
  );
  expect(orderAttractionReason(1)).toBe(
    "Order attraction is not supported; the adapter would place a plain spot order",
  );
  expect(orderAttractionReason(undefined, "neutral")).toBe(
    "Order attraction alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderAttractionReason(undefined, undefined, "custom")).toBe(
    "Client attraction alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-attraction floor", () => {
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
    ["attraction", "Order attraction is not supported; the adapter would place a plain spot order"],
    ["orderAttraction", "Order attraction alias is not supported; the adapter would place a plain spot order"],
    ["clientAttraction", "Client attraction alias is not supported; the adapter would place a plain spot order"],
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
