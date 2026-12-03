import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderVolumeReason } from "@/lib/orders/order-volume";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank volume aliases pass", () => {
  expect(orderVolumeReason()).toBeNull();
  expect(orderVolumeReason(undefined, undefined, undefined)).toBeNull();
  expect(orderVolumeReason(null, null, null)).toBeNull();
  expect(orderVolumeReason(false, false, false)).toBeNull();
  expect(orderVolumeReason("", "  ", "")).toBeNull();
});

test("a present volume alias is refused and does not halt", () => {
  expect(orderVolumeReason("high")).toBe(
    "Order volume is not supported; the adapter would place a plain spot order",
  );
  expect(orderVolumeReason(1)).toBe(
    "Order volume is not supported; the adapter would place a plain spot order",
  );
  expect(orderVolumeReason(undefined, "low")).toBe(
    "Order volume alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderVolumeReason(undefined, undefined, "custom")).toBe(
    "Client volume alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-volume floor", () => {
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
    ["volume", "Order volume is not supported; the adapter would place a plain spot order"],
    ["orderVolume", "Order volume alias is not supported; the adapter would place a plain spot order"],
    ["clientVolume", "Client volume alias is not supported; the adapter would place a plain spot order"],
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
