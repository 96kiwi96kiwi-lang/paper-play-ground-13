import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderPovertyReason } from "@/lib/orders/order-poverty";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank poverty aliases pass", () => {
  expect(orderPovertyReason()).toBeNull();
  expect(orderPovertyReason(undefined, undefined, undefined)).toBeNull();
  expect(orderPovertyReason(null, null, null)).toBeNull();
  expect(orderPovertyReason(false, false, false)).toBeNull();
  expect(orderPovertyReason("", "  ", "")).toBeNull();
});

test("a present poverty alias is refused and does not halt", () => {
  expect(orderPovertyReason("high")).toBe(
    "Order poverty is not supported; the adapter would place a plain spot order",
  );
  expect(orderPovertyReason(1)).toBe(
    "Order poverty is not supported; the adapter would place a plain spot order",
  );
  expect(orderPovertyReason(undefined, "low")).toBe(
    "Order poverty alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderPovertyReason(undefined, undefined, "custom")).toBe(
    "Client poverty alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-poverty floor", () => {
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
    ["poverty", "Order poverty is not supported; the adapter would place a plain spot order"],
    ["orderPoverty", "Order poverty alias is not supported; the adapter would place a plain spot order"],
    ["clientPoverty", "Client poverty alias is not supported; the adapter would place a plain spot order"],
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
