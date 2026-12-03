import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderGravityReason } from "@/lib/orders/order-gravity";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank gravity aliases pass", () => {
  expect(orderGravityReason()).toBeNull();
  expect(orderGravityReason(undefined, undefined, undefined)).toBeNull();
  expect(orderGravityReason(null, null, null)).toBeNull();
  expect(orderGravityReason(false, false, false)).toBeNull();
  expect(orderGravityReason("", "  ", "")).toBeNull();
});

test("a present gravity alias is refused and does not halt", () => {
  expect(orderGravityReason("hostile")).toBe(
    "Order gravity is not supported; the adapter would place a plain spot order",
  );
  expect(orderGravityReason(1)).toBe(
    "Order gravity is not supported; the adapter would place a plain spot order",
  );
  expect(orderGravityReason(undefined, "neutral")).toBe(
    "Order gravity alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderGravityReason(undefined, undefined, "custom")).toBe(
    "Client gravity alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-gravity floor", () => {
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
    ["gravity", "Order gravity is not supported; the adapter would place a plain spot order"],
    ["orderGravity", "Order gravity alias is not supported; the adapter would place a plain spot order"],
    ["clientGravity", "Client gravity alias is not supported; the adapter would place a plain spot order"],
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
