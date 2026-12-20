import { expect, test } from "vitest";
import { orderOneHundredSixtySevenReason } from "@/lib/orders/order-one-hundred-sixty-seven";

test("omitted, null, false, and blank one-hundred-sixty-seven flags pass", () => {
  expect(orderOneHundredSixtySevenReason(undefined)).toBeNull();
  expect(orderOneHundredSixtySevenReason(null, null, null)).toBeNull();
  expect(orderOneHundredSixtySevenReason(false, false, false)).toBeNull();
  expect(orderOneHundredSixtySevenReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-sixty-seven flags are refused and do not halt", () => {
  expect(orderOneHundredSixtySevenReason(true)).toBe(
    "Order one-hundred-sixty-seven is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtySevenReason(undefined, 1)).toBe(
    "Order one-hundred-sixty-seven alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtySevenReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-sixty-seven alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtySevenReason(0)).toBe(
    "Order one-hundred-sixty-seven is not supported; the adapter would place a plain spot order",
  );
});
