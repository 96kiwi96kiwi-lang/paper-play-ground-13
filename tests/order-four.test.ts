import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderFourReason } from "@/lib/orders/order-four";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank four aliases pass", () => {
  expect(orderFourReason()).toBeNull();
  expect(orderFourReason(undefined, undefined, undefined)).toBeNull();
  expect(orderFourReason(null, null, null)).toBeNull();
  expect(orderFourReason(false, false, false)).toBeNull();
  expect(orderFourReason("", "  ", "")).toBeNull();
});

test("a present four alias is refused and does not halt", () => {
  expect(orderFourReason("high")).toBe(
    "Order four is not supported; the adapter would place a plain spot order",
  );
  expect(orderFourReason(4)).toBe(
    "Order four is not supported; the adapter would place a plain spot order",
  );
  expect(orderFourReason(undefined, "low")).toBe(
    "Order four alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderFourReason(undefined, undefined, "custom")).toBe(
    "Client four alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-four floor", () => {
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
    ["four", "Order four is not supported; the adapter would place a plain spot order"],
    ["orderFour", "Order four alias is not supported; the adapter would place a plain spot order"],
    ["clientFour", "Client four alias is not supported; the adapter would place a plain spot order"],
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
