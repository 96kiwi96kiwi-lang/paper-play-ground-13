import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderFiveReason } from "@/lib/orders/order-five";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank five aliases pass", () => {
  expect(orderFiveReason()).toBeNull();
  expect(orderFiveReason(undefined, undefined, undefined)).toBeNull();
  expect(orderFiveReason(null, null, null)).toBeNull();
  expect(orderFiveReason(false, false, false)).toBeNull();
  expect(orderFiveReason("", "  ", "")).toBeNull();
});

test("a present five alias is refused and does not halt", () => {
  expect(orderFiveReason("high")).toBe(
    "Order five is not supported; the adapter would place a plain spot order",
  );
  expect(orderFiveReason(5)).toBe(
    "Order five is not supported; the adapter would place a plain spot order",
  );
  expect(orderFiveReason(undefined, "low")).toBe(
    "Order five alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderFiveReason(undefined, undefined, "custom")).toBe(
    "Client five alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-five floor", () => {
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
    ["five", "Order five is not supported; the adapter would place a plain spot order"],
    ["orderFive", "Order five alias is not supported; the adapter would place a plain spot order"],
    ["clientFive", "Client five alias is not supported; the adapter would place a plain spot order"],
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
