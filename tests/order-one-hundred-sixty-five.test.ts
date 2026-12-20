import { expect, test } from "vitest";
import { orderOneHundredSixtyFiveReason } from "@/lib/orders/order-one-hundred-sixty-five";

test("omitted, null, false, and blank one-hundred-sixty-five flags pass", () => {
  expect(orderOneHundredSixtyFiveReason(undefined)).toBeNull();
  expect(orderOneHundredSixtyFiveReason(null, null, null)).toBeNull();
  expect(orderOneHundredSixtyFiveReason(false, false, false)).toBeNull();
  expect(orderOneHundredSixtyFiveReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-sixty-five flags are refused and do not halt", () => {
  expect(orderOneHundredSixtyFiveReason(true)).toBe(
    "Order one-hundred-sixty-five is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyFiveReason(undefined, 1)).toBe(
    "Order one-hundred-sixty-five alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyFiveReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-sixty-five alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyFiveReason(0)).toBe(
    "Order one-hundred-sixty-five is not supported; the adapter would place a plain spot order",
  );
});
