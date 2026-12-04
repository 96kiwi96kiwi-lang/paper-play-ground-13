import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderHurtReason } from "@/lib/orders/order-hurt";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank hurt aliases pass", () => {
  expect(orderHurtReason()).toBeNull();
  expect(orderHurtReason(undefined, undefined, undefined)).toBeNull();
  expect(orderHurtReason(null, null, null)).toBeNull();
  expect(orderHurtReason(false, false, false)).toBeNull();
  expect(orderHurtReason("", "  ", "")).toBeNull();
});

test("a present hurt alias is refused and does not halt", () => {
  expect(orderHurtReason("high")).toBe(
    "Order hurt is not supported; the adapter would place a plain spot order",
  );
  expect(orderHurtReason(1)).toBe(
    "Order hurt is not supported; the adapter would place a plain spot order",
  );
  expect(orderHurtReason(undefined, "low")).toBe(
    "Order hurt alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderHurtReason(undefined, undefined, "custom")).toBe(
    "Client hurt alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-hurt floor", () => {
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
    ["hurt", "Order hurt is not supported; the adapter would place a plain spot order"],
    ["orderHurt", "Order hurt alias is not supported; the adapter would place a plain spot order"],
    ["clientHurt", "Client hurt alias is not supported; the adapter would place a plain spot order"],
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
