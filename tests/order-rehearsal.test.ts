import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderRehearsalReason } from "@/lib/orders/order-rehearsal";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank rehearsal aliases pass", () => {
  expect(orderRehearsalReason()).toBeNull();
  expect(orderRehearsalReason(undefined, undefined, undefined)).toBeNull();
  expect(orderRehearsalReason(null, null, null)).toBeNull();
  expect(orderRehearsalReason(false, false, false)).toBeNull();
  expect(orderRehearsalReason("", "  ", "")).toBeNull();
});

test("a present rehearsal alias is refused and does not halt", () => {
  expect(orderRehearsalReason("daily")).toBe(
    "Order rehearsal is not supported; the adapter would place a plain spot order",
  );
  expect(orderRehearsalReason(1)).toBe(
    "Order rehearsal is not supported; the adapter would place a plain spot order",
  );
  expect(orderRehearsalReason(undefined, "standard")).toBe(
    "Order rehearsal alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderRehearsalReason(undefined, undefined, "custom")).toBe(
    "Client rehearsal alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-rehearsal floor", () => {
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
    ["rehearsal", "Order rehearsal is not supported; the adapter would place a plain spot order"],
    ["orderRehearsal", "Order rehearsal alias is not supported; the adapter would place a plain spot order"],
    ["clientRehearsal", "Client rehearsal alias is not supported; the adapter would place a plain spot order"],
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
