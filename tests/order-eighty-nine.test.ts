import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderEightyNineReason } from "@/lib/orders/order-eighty-nine";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank eighty-nine aliases pass", () => {
  expect(orderEightyNineReason()).toBeNull();
  expect(orderEightyNineReason(undefined, undefined, undefined)).toBeNull();
  expect(orderEightyNineReason(null, null, null)).toBeNull();
  expect(orderEightyNineReason(false, false, false)).toBeNull();
  expect(orderEightyNineReason("", "  ", "")).toBeNull();
});

test("a present eighty-nine alias is refused and does not halt", () => {
  expect(orderEightyNineReason("high")).toBe(
    "Order eighty-nine is not supported; the adapter would place a plain spot order",
  );
  expect(orderEightyNineReason(1)).toBe(
    "Order eighty-nine is not supported; the adapter would place a plain spot order",
  );
  expect(orderEightyNineReason(undefined, "low")).toBe(
    "Order eighty-nine alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderEightyNineReason(undefined, undefined, "custom")).toBe(
    "Client eighty-nine alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-eighty-nine floor", () => {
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
    ["eightyNine", "Order eighty-nine is not supported; the adapter would place a plain spot order"],
    ["orderEightyNine", "Order eighty-nine alias is not supported; the adapter would place a plain spot order"],
    ["clientEightyNine", "Client eighty-nine alias is not supported; the adapter would place a plain spot order"],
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
