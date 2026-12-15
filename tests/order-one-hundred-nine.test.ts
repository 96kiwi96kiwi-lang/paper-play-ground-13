import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOneHundredNineReason } from "@/lib/orders/order-one-hundred-nine";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank one-hundred-nine aliases pass", () => {
  expect(orderOneHundredNineReason()).toBeNull();
  expect(orderOneHundredNineReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOneHundredNineReason(null, null, null)).toBeNull();
  expect(orderOneHundredNineReason(false, false, false)).toBeNull();
  expect(orderOneHundredNineReason("", "  ", "")).toBeNull();
});

test("a present one-hundred-nine alias is refused and does not halt", () => {
  expect(orderOneHundredNineReason("high")).toBe(
    "Order one-hundred-nine is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredNineReason(1)).toBe(
    "Order one-hundred-nine is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredNineReason(undefined, "low")).toBe(
    "Order one-hundred-nine alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredNineReason(undefined, undefined, "custom")).toBe(
    "Client one-hundred-nine alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-one-hundred-nine floor", () => {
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
    ["oneHundredNine", "Order one-hundred-nine is not supported; the adapter would place a plain spot order"],
    ["orderOneHundredNine", "Order one-hundred-nine alias is not supported; the adapter would place a plain spot order"],
    ["clientOneHundredNine", "Client one-hundred-nine alias is not supported; the adapter would place a plain spot order"],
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
