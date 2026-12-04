import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderTraumaReason } from "@/lib/orders/order-trauma";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank trauma aliases pass", () => {
  expect(orderTraumaReason()).toBeNull();
  expect(orderTraumaReason(undefined, undefined, undefined)).toBeNull();
  expect(orderTraumaReason(null, null, null)).toBeNull();
  expect(orderTraumaReason(false, false, false)).toBeNull();
  expect(orderTraumaReason("", "  ", "")).toBeNull();
});

test("a present trauma alias is refused and does not halt", () => {
  expect(orderTraumaReason("high")).toBe(
    "Order trauma is not supported; the adapter would place a plain spot order",
  );
  expect(orderTraumaReason(1)).toBe(
    "Order trauma is not supported; the adapter would place a plain spot order",
  );
  expect(orderTraumaReason(undefined, "low")).toBe(
    "Order trauma alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderTraumaReason(undefined, undefined, "custom")).toBe(
    "Client trauma alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-trauma floor", () => {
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
    ["trauma", "Order trauma is not supported; the adapter would place a plain spot order"],
    ["orderTrauma", "Order trauma alias is not supported; the adapter would place a plain spot order"],
    ["clientTrauma", "Client trauma alias is not supported; the adapter would place a plain spot order"],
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
