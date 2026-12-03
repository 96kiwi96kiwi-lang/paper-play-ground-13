import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderDreadReason } from "@/lib/orders/order-dread";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank dread aliases pass", () => {
  expect(orderDreadReason()).toBeNull();
  expect(orderDreadReason(undefined, undefined, undefined)).toBeNull();
  expect(orderDreadReason(null, null, null)).toBeNull();
  expect(orderDreadReason(false, false, false)).toBeNull();
  expect(orderDreadReason("", "  ", "")).toBeNull();
});

test("a present dread alias is refused and does not halt", () => {
  expect(orderDreadReason("high")).toBe(
    "Order dread is not supported; the adapter would place a plain spot order",
  );
  expect(orderDreadReason(1)).toBe(
    "Order dread is not supported; the adapter would place a plain spot order",
  );
  expect(orderDreadReason(undefined, "low")).toBe(
    "Order dread alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderDreadReason(undefined, undefined, "custom")).toBe(
    "Client dread alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-dread floor", () => {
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
    ["dread", "Order dread is not supported; the adapter would place a plain spot order"],
    ["orderDread", "Order dread alias is not supported; the adapter would place a plain spot order"],
    ["clientDread", "Client dread alias is not supported; the adapter would place a plain spot order"],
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
