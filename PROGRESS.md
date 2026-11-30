# Progress

## Hour 13 (odd, 2026-11-30): order-projection metadata floor

Wired `orderProjectionReason` into the persistent OrderManager so a present `projection`, `orderProjection`, or `clientProjection` is refused before any adapter call, matching the order-forecast pattern.

- Helper in `src/lib/orders/order-projection.ts`.
- Tests in `tests/order-projection.test.ts` cover the helper and the submit path.
- Updated README current status, docs/ORDER_PROJECTION_FLOOR.md, and this progress note.

Default remains paper. No secrets. No live trading without server-side owner credentials.

Previous floors (order-forecast, order-preview, etc.) remain in place.

## Hour 11 (odd, 2026-11-30): order-forecast metadata floor

Wired `orderForecastReason` into the persistent OrderManager so a present `forecast`, `orderForecast`, or `clientForecast` is refused before any adapter call, matching the order-preview pattern.

- Helper in `src/lib/orders/order-forecast.ts`.
- Tests in `tests/order-forecast.test.ts` cover the helper and the submit path.
- Updated README current status, docs/ORDER_FORECAST_FLOOR.md, and this progress note.

Default remains paper. No secrets. No live trading without server-side owner credentials.

Previous floors (order-preview, order-simulation, etc.) remain in place.

## Hour 9 (odd, 2026-11-30): order-preview metadata floor

Wired `orderPreviewReason` into the persistent OrderManager so a present `preview`, `orderPreview`, or `clientPreview` is refused before any adapter call, matching the order-simulation pattern.

- Helper in `src/lib/orders/order-preview.ts`.
- Tests in `tests/order-preview.test.ts` cover the helper and the submit path.
- Updated README current status, docs/ORDER_PREVIEW_FLOOR.md, and this progress note.

Default remains paper. No secrets. No live trading without server-side owner credentials.

Previous floors (order-simulation, order-rehearsal, etc.) remain in place.

(Earlier hours continue the same pattern of adding one metadata floor per odd hour. Full history preserved in git.)
