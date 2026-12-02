import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderCharismaReason } from "@/lib/orders/order-charisma";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank charisma aliases pass", () => {
  expect(orderCharismaReason()).toBeNull();
  expect(orderCharismaReason(undefined, undefined, undefined)).toBeNull();
  expect(orderCharismaReason(null, null, null)).toBeNull();
  expect(orderCharismaReason(false, false, false)).toBeNull();
  expect(orderCharismaReason("", "  ", "")).toBeNull();
});

test("a present charisma alias is refused and does not halt", () => {
  expect(orderCharismaReason("hostile")).toBe(
    "Order charisma is not supported; the adapter would place a plain spot order",
  );
  expect(orderCharismaReason(1)).toBe(
    "Order charisma is not supported; the adapter would place a plain spot order",
  );
  expect(orderCharismaReason(undefined, "neutral")).toBe(
    "Order charisma alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderCharismaReason(undefined, undefined, "custom")).toBe(
    "Client charisma alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-charisma floor", () => {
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
    ["charisma", "Order charisma is not supported; the adapter would place a plain spot order"],
    ["orderCharisma", "Order charisma alias is not supported; the adapter would place a plain spot order"],
    ["clientCharisma", "Client charisma alias is not supported; the adapter would place a plain spot order"],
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
