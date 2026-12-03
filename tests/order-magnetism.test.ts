import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderMagnetismReason } from "@/lib/orders/order-magnetism";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank magnetism aliases pass", () => {
  expect(orderMagnetismReason()).toBeNull();
  expect(orderMagnetismReason(undefined, undefined, undefined)).toBeNull();
  expect(orderMagnetismReason(null, null, null)).toBeNull();
  expect(orderMagnetismReason(false, false, false)).toBeNull();
  expect(orderMagnetismReason("", "  ", "")).toBeNull();
});

test("a present magnetism alias is refused and does not halt", () => {
  expect(orderMagnetismReason("hostile")).toBe(
    "Order magnetism is not supported; the adapter would place a plain spot order",
  );
  expect(orderMagnetismReason(1)).toBe(
    "Order magnetism is not supported; the adapter would place a plain spot order",
  );
  expect(orderMagnetismReason(undefined, "neutral")).toBe(
    "Order magnetism alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderMagnetismReason(undefined, undefined, "custom")).toBe(
    "Client magnetism alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-magnetism floor", () => {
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
    ["magnetism", "Order magnetism is not supported; the adapter would place a plain spot order"],
    ["orderMagnetism", "Order magnetism alias is not supported; the adapter would place a plain spot order"],
    ["clientMagnetism", "Client magnetism alias is not supported; the adapter would place a plain spot order"],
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
