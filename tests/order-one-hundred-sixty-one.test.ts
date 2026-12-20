import { expect, test } from "vitest";
import { orderOneHundredSixtyOneReason } from "@/lib/orders/order-one-hundred-sixty-one";

test("omitted, null, false, and blank one-hundred-sixty-one flags pass", () => {
  expect(orderOneHundredSixtyOneReason(undefined)).toBeNull();
  expect(orderOneHundredSixtyOneReason(null, null, null)).toBeNull();
  expect(orderOneHundredSixtyOneReason(false, false, false)).toBeNull();
  expect(orderOneHundredSixtyOneReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-sixty-one flags are refused and do not halt", () => {
  expect(orderOneHundredSixtyOneReason(true)).toBe(
    "Order one-hundred-sixty-one is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyOneReason(undefined, 1)).toBe(
    "Order one-hundred-sixty-one alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyOneReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-sixty-one alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyOneReason(0)).toBe(
    "Order one-hundred-sixty-one is not supported; the adapter would place a plain spot order",
  );
});
