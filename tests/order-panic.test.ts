import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderPanicReason } from "@/lib/orders/order-panic";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank panic aliases pass", () => {
  expect(orderPanicReason()).toBeNull();
  expect(orderPanicReason(undefined, undefined, undefined)).toBeNull();
  expect(orderPanicReason(null, null, null)).toBeNull();
  expect(orderPanicReason(false, false, false)).toBeNull();
  expect(orderPanicReason("", "  ", "")).toBeNull();
});

test("a present panic alias is refused and does not halt", () => {
  expect(orderPanicReason("high")).toBe(
    "Order panic is not supported; the adapter would place a plain spot order",
  );
  expect(orderPanicReason(1)).toBe(
    "Order panic is not supported; the adapter would place a plain spot order",
  );
  expect(orderPanicReason(undefined, "low")).toBe(
    "Order panic alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderPanicReason(undefined, undefined, "custom")).toBe(
    "Client panic alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-panic floor", () => {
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
    ["panic", "Order panic is not supported; the adapter would place a plain spot order"],
    ["orderPanic", "Order panic alias is not supported; the adapter would place a plain spot order"],
    ["clientPanic", "Client panic alias is not supported; the adapter would place a plain spot order"],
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
