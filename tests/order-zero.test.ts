import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderZeroReason } from "@/lib/orders/order-zero";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank zero aliases pass", () => {
  expect(orderZeroReason()).toBeNull();
  expect(orderZeroReason(undefined, undefined, undefined)).toBeNull();
  expect(orderZeroReason(null, null, null)).toBeNull();
  expect(orderZeroReason(false, false, false)).toBeNull();
  expect(orderZeroReason("", "  ", "")).toBeNull();
});

test("a present zero alias is refused and does not halt", () => {
  expect(orderZeroReason("high")).toBe(
    "Order zero is not supported; the adapter would place a plain spot order",
  );
  expect(orderZeroReason(1)).toBe(
    "Order zero is not supported; the adapter would place a plain spot order",
  );
  expect(orderZeroReason(undefined, "low")).toBe(
    "Order zero alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderZeroReason(undefined, undefined, "custom")).toBe(
    "Client zero alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-zero floor", () => {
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
    ["zero", "Order zero is not supported; the adapter would place a plain spot order"],
    ["orderZero", "Order zero alias is not supported; the adapter would place a plain spot order"],
    ["clientZero", "Client zero alias is not supported; the adapter would place a plain spot order"],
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
