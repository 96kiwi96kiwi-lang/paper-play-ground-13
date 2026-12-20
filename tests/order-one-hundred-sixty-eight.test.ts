import { expect, test } from "vitest";
import { orderOneHundredSixtyEightReason } from "@/lib/orders/order-one-hundred-sixty-eight";

test("omitted, null, false, and blank one-hundred-sixty-eight flags pass", () => {
  expect(orderOneHundredSixtyEightReason(undefined)).toBeNull();
  expect(orderOneHundredSixtyEightReason(null, null, null)).toBeNull();
  expect(orderOneHundredSixtyEightReason(false, false, false)).toBeNull();
  expect(orderOneHundredSixtyEightReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-sixty-eight flags are refused and do not halt", () => {
  expect(orderOneHundredSixtyEightReason(true)).toBe(
    "Order one-hundred-sixty-eight is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyEightReason(undefined, 1)).toBe(
    "Order one-hundred-sixty-eight alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyEightReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-sixty-eight alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyEightReason(0)).toBe(
    "Order one-hundred-sixty-eight is not supported; the adapter would place a plain spot order",
  );
});
