import { expect, test } from "vitest";
import { orderOneHundredSixtyNineReason } from "@/lib/orders/order-one-hundred-sixty-nine";

test("omitted, null, false, and blank one-hundred-sixty-nine flags pass", () => {
  expect(orderOneHundredSixtyNineReason(undefined)).toBeNull();
  expect(orderOneHundredSixtyNineReason(null, null, null)).toBeNull();
  expect(orderOneHundredSixtyNineReason(false, false, false)).toBeNull();
  expect(orderOneHundredSixtyNineReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-sixty-nine flags are refused and do not halt", () => {
  expect(orderOneHundredSixtyNineReason(true)).toBe(
    "Order one-hundred-sixty-nine is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyNineReason(undefined, 1)).toBe(
    "Order one-hundred-sixty-nine alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyNineReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-sixty-nine alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyNineReason(0)).toBe(
    "Order one-hundred-sixty-nine is not supported; the adapter would place a plain spot order",
  );
});
