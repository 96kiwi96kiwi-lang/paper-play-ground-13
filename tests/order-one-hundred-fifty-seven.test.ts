import { expect, test } from "vitest";
import { orderOneHundredFiftySevenReason } from "@/lib/orders/order-one-hundred-fifty-seven";

test("omitted, null, false, and blank one-hundred-fifty-seven flags pass", () => {
  expect(orderOneHundredFiftySevenReason(undefined)).toBeNull();
  expect(orderOneHundredFiftySevenReason(null, null, null)).toBeNull();
  expect(orderOneHundredFiftySevenReason(false, false, false)).toBeNull();
  expect(orderOneHundredFiftySevenReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-fifty-seven flags are refused and do not halt", () => {
  expect(orderOneHundredFiftySevenReason(true)).toBe(
    "Order one-hundred-fifty-seven is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFiftySevenReason(undefined, 1)).toBe(
    "Order one-hundred-fifty-seven alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFiftySevenReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-fifty-seven alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFiftySevenReason(0)).toBe(
    "Order one-hundred-fifty-seven is not supported; the adapter would place a plain spot order",
  );
});
