import { expect, test } from "vitest";
import { orderOneHundredFiftyEightReason } from "@/lib/orders/order-one-hundred-fifty-eight";

test("omitted, null, false, and blank one-hundred-fifty-eight flags pass", () => {
  expect(orderOneHundredFiftyEightReason(undefined)).toBeNull();
  expect(orderOneHundredFiftyEightReason(null, null, null)).toBeNull();
  expect(orderOneHundredFiftyEightReason(false, false, false)).toBeNull();
  expect(orderOneHundredFiftyEightReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-fifty-eight flags are refused and do not halt", () => {
  expect(orderOneHundredFiftyEightReason(true)).toBe(
    "Order one-hundred-fifty-eight is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFiftyEightReason(undefined, 1)).toBe(
    "Order one-hundred-fifty-eight alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFiftyEightReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-fifty-eight alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFiftyEightReason(0)).toBe(
    "Order one-hundred-fifty-eight is not supported; the adapter would place a plain spot order",
  );
});
