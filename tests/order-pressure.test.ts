import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderPressureReason } from "@/lib/orders/order-pressure";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank pressure aliases pass", () => {
  expect(orderPressureReason()).toBeNull();
  expect(orderPressureReason(undefined, undefined, undefined)).toBeNull();
  expect(orderPressureReason(null, null, null)).toBeNull();
  expect(orderPressureReason(false, false, false)).toBeNull();
  expect(orderPressureReason("", "  ", "")).toBeNull();
});

test("a present pressure alias is refused and does not halt", () => {
  expect(orderPressureReason("high")).toBe(
    "Order pressure is not supported; the adapter would place a plain spot order",
  );
  expect(orderPressureReason(1)).toBe(
    "Order pressure is not supported; the adapter would place a plain spot order",
  );
  expect(orderPressureReason(undefined, "low")).toBe(
    "Order pressure alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderPressureReason(undefined, undefined, "custom")).toBe(
    "Client pressure alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-pressure floor", () => {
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
    ["pressure", "Order pressure is not supported; the adapter would place a plain spot order"],
    ["orderPressure", "Order pressure alias is not supported; the adapter would place a plain spot order"],
    ["clientPressure", "Client pressure alias is not supported; the adapter would place a plain spot order"],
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
