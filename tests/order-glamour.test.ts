import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderGlamourReason } from "@/lib/orders/order-glamour";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank glamour aliases pass", () => {
  expect(orderGlamourReason()).toBeNull();
  expect(orderGlamourReason(undefined, undefined, undefined)).toBeNull();
  expect(orderGlamourReason(null, null, null)).toBeNull();
  expect(orderGlamourReason(false, false, false)).toBeNull();
  expect(orderGlamourReason("", "  ", "")).toBeNull();
});

test("a present glamour alias is refused and does not halt", () => {
  expect(orderGlamourReason("hostile")).toBe(
    "Order glamour is not supported; the adapter would place a plain spot order",
  );
  expect(orderGlamourReason(1)).toBe(
    "Order glamour is not supported; the adapter would place a plain spot order",
  );
  expect(orderGlamourReason(undefined, "neutral")).toBe(
    "Order glamour alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderGlamourReason(undefined, undefined, "custom")).toBe(
    "Client glamour alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-glamour floor", () => {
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
    ["glamour", "Order glamour is not supported; the adapter would place a plain spot order"],
    ["orderGlamour", "Order glamour alias is not supported; the adapter would place a plain spot order"],
    ["clientGlamour", "Client glamour alias is not supported; the adapter would place a plain spot order"],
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
