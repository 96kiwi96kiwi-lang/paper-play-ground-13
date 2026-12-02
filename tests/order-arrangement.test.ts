import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderArrangementReason } from "@/lib/orders/order-arrangement";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank arrangement aliases pass", () => {
  expect(orderArrangementReason()).toBeNull();
  expect(orderArrangementReason(undefined, undefined, undefined)).toBeNull();
  expect(orderArrangementReason(null, null, null)).toBeNull();
  expect(orderArrangementReason(false, false, false)).toBeNull();
  expect(orderArrangementReason("", "  ", "")).toBeNull();
});

test("a present arrangement alias is refused and does not halt", () => {
  expect(orderArrangementReason("layered")).toBe(
    "Order arrangement is not supported; the adapter would place a plain spot order",
  );
  expect(orderArrangementReason(1)).toBe(
    "Order arrangement is not supported; the adapter would place a plain spot order",
  );
  expect(orderArrangementReason(undefined, "balanced")).toBe(
    "Order arrangement alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderArrangementReason(undefined, undefined, "custom")).toBe(
    "Client arrangement alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-arrangement floor", () => {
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
    ["arrangement", "Order arrangement is not supported; the adapter would place a plain spot order"],
    ["orderArrangement", "Order arrangement alias is not supported; the adapter would place a plain spot order"],
    ["clientArrangement", "Client arrangement alias is not supported; the adapter would place a plain spot order"],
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
        [field]: "layered",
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
