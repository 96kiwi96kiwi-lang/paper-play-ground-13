import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderAppealReason } from "@/lib/orders/order-appeal";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank appeal aliases pass", () => {
  expect(orderAppealReason()).toBeNull();
  expect(orderAppealReason(undefined, undefined, undefined)).toBeNull();
  expect(orderAppealReason(null, null, null)).toBeNull();
  expect(orderAppealReason(false, false, false)).toBeNull();
  expect(orderAppealReason("", "  ", "")).toBeNull();
});

test("a present appeal alias is refused and does not halt", () => {
  expect(orderAppealReason("hostile")).toBe(
    "Order appeal is not supported; the adapter would place a plain spot order",
  );
  expect(orderAppealReason(1)).toBe(
    "Order appeal is not supported; the adapter would place a plain spot order",
  );
  expect(orderAppealReason(undefined, "neutral")).toBe(
    "Order appeal alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderAppealReason(undefined, undefined, "custom")).toBe(
    "Client appeal alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-appeal floor", () => {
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
    ["appeal", "Order appeal is not supported; the adapter would place a plain spot order"],
    ["orderAppeal", "Order appeal alias is not supported; the adapter would place a plain spot order"],
    ["clientAppeal", "Client appeal alias is not supported; the adapter would place a plain spot order"],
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
