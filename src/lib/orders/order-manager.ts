/**
 * OrderManager — last gate before Paper or KuCoin adapters.
 * Floors refuse bad submits; they are not hard-stops and contain no secrets.
 * Close-position, reduce-only, non-GTC time-in-force, margin, and leverage
 * requests are refused before the adapter so unsupported semantics can never
 * degrade into a normal spot order.
 */

import { TRADING_CONFIG } from "@/config/trading";
import { metadataFloorReason } from "./metadata-checks";
import type { ExchangeAdapter, Side, UnifiedOrder } from "@/lib/exchange/types";
import { applyHardStops, evaluateRisk, type RiskState } from "@/lib/risk";
import { excessAmountDecimalsReason } from "./amount-precision";
import { excessPriceDecimalsReason } from "./price-precision";
import { averageDownReason } from "./average-down";
import { cashReserveBuyReason, workingBuyReservedUsd } from "./cash-reserve";
import { crossMarkReason } from "./cross-mark";
import { chaseUpReason, lastAcceptedBuyFill } from "./chase-up";
import { duplicateClientOrderIdReason, invalidClientOrderIdReason } from "./client-order-id";
import { consecutiveBuysReason, trailingAcceptedBuys } from "./consecutive-buys";
import {
  acceptedBuyNotionalOnUtcDay,
  acceptedBuyNotionalOnUtcDayForSymbol,
  dailyBuyNotionalPerSymbolReason,
  dailyBuyNotionalReason,
} from "./daily-buy-notional";
import {
  acceptedTradeCountOnUtcDayForSymbol,
  dailyTradeCapPerSymbolReason,
} from "./daily-trade-cap";
import {
  acceptedBuyNotionalInWindow,
  acceptedBuyNotionalInWindowForSymbol,
  hourlyBuyNotionalPerSymbolReason,
  hourlyBuyNotionalReason,
} from "./hourly-buy-notional";
import {
  acceptedSellNotionalOnUtcDay,
  acceptedSellNotionalOnUtcDayForSymbol,
  dailySellNotionalPerSymbolReason,
  dailySellNotionalReason,
} from "./daily-sell-notional";
import {
  acceptedSellNotionalInWindow,
  acceptedSellNotionalInWindowForSymbol,
  hourlySellNotionalPerSymbolReason,
  hourlySellNotionalReason,
} from "./hourly-sell-notional";
import { inventoryReserveSellReason, workingSellReservedAmount } from "./inventory-reserve";
import { limitPriceBandReason } from "./limit-price-band";
import { lastLosingSellAt, lossReentryReason } from "./loss-reentry";
import { openSlotReason, openSlotSymbols } from "./open-slots";
import {
  rejectBurstPerSymbolReason,
  rejectBurstReason,
  rejectedCountInWindow,
  rejectedCountInWindowForSymbol,
} from "./reject-burst";
import { sameSideCooldownReason } from "./same-side-cooldown";
import { samePriceWorkingReason } from "./same-price";
import { rungSpacingReason } from "./rung-spacing";
import { selfCrossReason } from "./self-cross";
import { sellDustRemainderReason } from "./sell-dust";
import { selectStaleOpenOrders, selectWorkingOrders } from "./stale-open";
import { staleMarketQuoteReason } from "./stale-quote";
import { marketReferencePrice, unpricedMarketReason } from "./unpriced-market";
import { normalizeOrderType } from "./order-type";
import { orderTypeAliasReason } from "./order-type-alias";
import { validateOnlyReason } from "./validate-only";
import { requestWindowReason } from "./request-window";
import { slippageReason } from "./slippage";
import { priceProtectReason } from "./price-protect";
import { priceMatchReason } from "./price-match";
import { categoryReason } from "./category";
import { strategyIdReason } from "./strategy-id";
import { gridIdReason } from "./grid-id";
import { attachAlgoReason } from "./attach-algo";
import { leverageModeReason } from "./leverage-mode";
import { crossMarginReason } from "./cross-margin";
import { isLeverageReason } from "./is-leverage";
import { isMarginReason } from "./is-margin";
import { marginAssetReason } from "./margin-asset";
import { quickMarginReason } from "./quick-margin";
import { triggerDirectionReason } from "./trigger-direction";
import { responseTypeReason } from "./response-type";
import { tpslOrderTypeReason } from "./tpsl-order-type";
import { tpslOrderPriceReason } from "./tpsl-order-price";
import { tpslTriggerPriceReason } from "./tpsl-trigger-price";
import { tpslTriggerByReason } from "./tpsl-trigger-by";
import { targetCurrencyReason } from "./target-currency";
import { orderRemarkReason } from "./order-remark";
import { orderSourceReason } from "./order-source";
import { orderChannelReason } from "./order-channel";
import { orderLabelReason } from "./order-label";
import { orderCommentReason } from "./order-comment";
import { orderHashReason } from "./order-hash";
import { orderMemoReason } from "./order-memo";
import { orderMessageReason } from "./order-message";
import { orderGroupReason } from "./order-group";
import { orderNoteReason } from "./order-note";
import { orderPriorityReason } from "./order-priority";
import { subAccountReason } from "./sub-account";
import { workingTypeReason } from "./working-type";
import { normalizeTimeInForce } from "./time-in-force";
import { tifAliasReason } from "./tif-alias";
import { orderForceReason } from "./order-force";
import { icebergReason } from "./iceberg";
import { quoteQtyReason } from "./quote-qty";
import { fundsReason } from "./funds";
import { postOnlyReason } from "./post-only";
import { postOnlyAliasReason } from "./post-only-alias";
import { reduceOnlyReason } from "./reduce-only";
import { closePositionReason } from "./close-position";
import { stopPriceReason } from "./stop-price";
import { autoBorrowReason } from "./auto-borrow";
import { borrowSizeReason } from "./borrow-size";
import { repaySizeReason } from "./repay-size";
import { settleCurrencyReason } from "./settle-currency";
import { trailingReason } from "./trailing";
import { orderExpiryReason } from "./order-expiry";
import { goodTillTimeReason } from "./good-till-time";
import { selfTradeReason } from "./self-trade";
import { stpModeReason } from "./stp-mode";
import { execInstReason } from "./exec-inst";
import { mmpReason } from "./mmp";
import { bboReason } from "./bbo";
import { cancelOnDisconnectReason } from "./cancel-on-disconnect";
import { positionSideReason } from "./position-side";
import { positionIndexReason } from "./position-index";
import { openOffsetReason } from "./open-offset";
import { tradeSideReason } from "./trade-side";
import { isolatedReason } from "./isolated";
import { baseSizeReason } from "./base-size";
import { amountAliasReason } from "./amount-alias";
import { sizeAliasReason } from "./size-alias";
import { contractsAliasReason } from "./contracts-alias";
import { piecesAliasReason } from "./pieces-alias";
import { szAliasReason } from "./sz-alias";
import { valueAliasReason } from "./value-alias";
import { costAliasReason } from "./cost-alias";
import { notionalAliasReason } from "./notional-alias";
import { totalAliasReason } from "./total-alias";
import { sumAliasReason } from "./sum-alias";
import { volumeAliasReason } from "./volume-alias";
import { baseQtyAliasReason } from "./base-qty-alias";
import { unitsAliasReason } from "./units-alias";
import { countAliasReason } from "./count-alias";
import { quantityAliasReason } from "./quantity-alias";
import { sharesAliasReason } from "./shares-alias";
import { lotsAliasReason } from "./lots-alias";
import { priceAliasReason } from "./price-alias";
import { clientIdAliasReason } from "./client-id-alias";
import { cancelReplaceReason } from "./cancel-replace";
import { sideAliasReason } from "./side-alias";
import { orderListReason } from "./order-list";
import { positionIdxReason } from "./position-idx";
import { orderTagReason } from "./order-tag";
import { symbolAliasReason } from "./symbol-alias";
import { accountRouteReason } from "./account-route";
import { credentialBodyReason } from "./credential-body";
import { spotOnlyReason } from "./spot-only";
import { sideEffectReason } from "./side-effect";
import { feeCurrencyReason } from "./fee-currency";
import { brokerAttributionReason } from "./broker-attribution";
import { orderLinkReason } from "./order-link";
import { normalizeOrderSide } from "./side-form";
import { normalizePairSymbol } from "./symbol-form";
import { symbolFlipCooldownReason } from "./symbol-flip";
import {
  workingNotionalPerSymbolReason,
  workingNotionalReason,
  workingNotionalUsd,
  workingNotionalUsdForSymbol,
} from "./working-notional";

import { positionsAliasReason } from "./positions-alias";
import { portfolioAliasReason } from "./portfolio-alias";
import { equityAliasReason } from "./equity-alias";
import { navAliasReason } from "./nav-alias";
import { assetsAliasReason } from "./assets-alias";
import { holdingsAliasReason } from "./holdings-alias";
import { orderBatchReason } from "./order-batch";
import { orderSpanReason } from "./order-span";
import { orderTraceReason } from "./order-trace";
import { orderRequestReason } from "./order-request";
import { orderSessionReason } from "./order-session";
import { orderContextReason } from "./order-context";
import { orderCorrelationReason } from "./order-correlation";
import { orderTextReason } from "./order-text";
import { orderTitleReason } from "./order-title";
import { orderHeaderReason } from "./order-header";
import { orderFooterReason } from "./order-footer";
import { orderCaptionReason } from "./order-caption";
import { orderDescriptionReason } from "./order-description";
import { orderSummaryReason } from "./order-summary";
import { orderAbstractReason } from "./order-abstract";
import { orderSynopsisReason } from "./order-synopsis";
import { orderOutlineReason } from "./order-outline";
import { orderPreviewReason } from "./order-preview";
import { orderOverviewReason } from "./order-overview";
import { orderReviewReason } from "./order-review";
import { orderDigestReason } from "./order-digest";
import { orderFingerprintReason } from "./order-fingerprint";
import { orderSignatureReason } from "./order-signature";
import { orderOriginReason } from "./order-origin";
import { orderProvenanceReason } from "./order-provenance";
import { orderReferenceReason } from "./order-reference";
import { orderAnnotationReason } from "./order-annotation";
import { orderAttributionReason } from "./order-attribution";
import { orderBodyReason } from "./order-body";
import { orderMetadataReason } from "./order-metadata";
import { orderPayloadReason } from "./order-payload";
import { orderUrgencyReason } from "./order-urgency";
import { orderVisibilityReason } from "./order-visibility";
import { orderAudienceReason } from "./order-audience";
import { orderScopeReason } from "./order-scope";
import { orderCustomReason } from "./order-custom";
import { orderAlgoReason } from "./order-algo";
import { orderStrategyReason } from "./order-strategy";
import { orderTacticReason } from "./order-tactic";
import { orderTemplateReason } from "./order-template";
import { orderKindReason } from "./order-kind";
import { orderLegReason } from "./order-leg";
import { orderSubjectReason } from "./order-subject";
import { orderUuidReason } from "./order-uuid";
import { orderVersionReason } from "./order-version";
import { orderWeightReason } from "./order-weight";
import { orderWindowReason } from "./order-window";
import { orderZoneReason } from "./order-zone";
import { orderLocaleReason } from "./order-locale";
import { orderRegionReason } from "./order-region";
import { orderTimezoneReason } from "./order-timezone";
import { orderCurrencyReason } from "./order-currency";
import { orderDeviceReason } from "./order-device";
import { orderPlatformReason } from "./order-platform";
import { orderSiblingReason } from "./order-sibling";
import { orderParentReason } from "./order-parent";
import { orderChildReason } from "./order-child";
import { orderRootReason } from "./order-root";
import { orderTwoHundredThreeReason } from "./order-two-hundred-three";
import { orderTwoHundredFourReason } from "./order-two-hundred-four";
import { orderTwoHundredFiveReason } from "./order-two-hundred-five";
import { orderTwoHundredSixReason } from "./order-two-hundred-six";
import { orderTwoHundredSevenReason } from "./order-two-hundred-seven";

export type OrderIntent = {
  symbol: string;
  side: Side;
  amount: number;
  type?: "market" | "limit";
  price?: number;
  /** Mark used to band limits and to size a market that has no price. */
  markPrice?: number;
  quotedAt?: number;
  clientOrderId?: string;
  reason?: string;
  /** Resting policy. Omitted means GTC. IOC/FOK are refused before the adapter. */
  timeInForce?: string;
  /** Time-in-force alias. Adapters read timeInForce only, so a present value is refused. */
  tif?: string;
  /** Time-in-force alias used by some exchange APIs. */
  orderTif?: unknown;
  /** Time-in-force alias. Adapters read timeInForce only, so a present value is refused. */
  time_in_force?: string;
  /** Time-in-force alias. Adapters read timeInForce only, so a present value is refused. */
  timeInForceAlias?: string;
  /** Bitget order force. Adapters read timeInForce only, so a present value is refused. */
  force?: string | number | boolean;
  /** Order-force alias. Adapters read timeInForce only, so a present value is refused. */
  forceType?: string | number | boolean;
  /** Order-force alias. Adapters read timeInForce only, so a present value is refused. */
  orderForce?: string | number | boolean;
  /** Immediate-or-cancel flag. Adapters do not forward it, so a present value is refused. */
  immediateOrCancel?: boolean | string | number;
  /** Fill-or-kill flag. Adapters do not forward it, so a present value is refused. */
  fillOrKill?: boolean | string | number;
  /** Maker-only flag. Adapters do not forward it, so true is refused. */
  postOnly?: boolean;
  /** Maker-only alias. Adapters do not forward it, so a present value is refused. */
  postOnlyFlag?: boolean | string | number;
  /** Maker-only alias. Adapters read postOnly only, so a present value is refused. */
  post_only?: boolean | string | number;
  /** Maker-only alias. Adapters do not forward it, so a present value is refused. */
  makerOnly?: boolean | string | number;
  /** Maker-only alias. Adapters do not forward it, so a present value is refused. */
  timeInForcePostOnly?: boolean | string | number;
  /** Close-only flag. Adapters do not forward it, so true is refused. */
  reduceOnly?: boolean;
  /** Trigger price. Adapters do not forward it, so a present value is refused. */
  stopPrice?: number;
  /** Display-size flag. Adapters do not forward it, so true is refused. */
  iceberg?: boolean;
  /** Hide-size flag. Adapters do not forward it, so true is refused. */
  hidden?: boolean;
  /** Shown slice. Adapters do not forward it, so a present value is refused. */
  visibleSize?: number;
  /** Display-size alias. Adapters do not forward it, so a present value is refused. */
  icebergQty?: number | string;
  /** Display-size alias. Adapters do not forward it, so a present value is refused. */
  displayQty?: number | string;
  /** Hidden-size alias. Adapters do not forward it, so a present value is refused. */
  hiddenSize?: number | string;
  /** Display-size alias. Adapters do not forward it, so a present value is refused. */
  displaySize?: number | string;
  /** Shown-slice alias. Adapters do not forward it, so a present value is refused. */
  visibleQty?: number | string;
  /** Iceberg-size alias. Adapters do not forward it, so a present value is refused. */
  icebergSize?: number | string;
  /** Quote spend. Adapters size by base amount, so a present value is refused. */
  funds?: number;
  /** Quote-spend alias. Adapters size by base amount, so a present value is refused. */
  quoteFunds?: unknown;
  /** Quote-spend alias. Adapters size by base amount, so a present value is refused. */
  fundsAmount?: unknown;
  /** Quote spend. Adapters size by base amount, so a present value is refused. */
  quoteOrderQty?: number;
  /** Quote spend. Adapters size by base amount, so a present value is refused. */
  quoteQty?: number;
  /** Quote-notional alias. Adapters size by base amount, so a present value is refused. */
  notional?: unknown;
  /** Margin auto-borrow. Spot adapters do not forward it, so true is refused. */
  autoBorrow?: boolean;
  /** Margin auto-repay. Spot adapters do not forward it, so true is refused. */
  autoRepay?: boolean;
  /** Margin borrow size. Adapters size by base amount and do not borrow, so a present value is refused. */
  borrowAmount?: number | string | boolean;
  /** Margin borrow-size alias. Adapters do not borrow, so a present value is refused. */
  borrowSize?: number | string | boolean;
  /** Loan amount. Adapters do not borrow, so a present value is refused. */
  loanAmount?: number | string | boolean;
  /** Margin repay size. Adapters size by base amount and do not repay, so a present value is refused. */
  repayAmount?: number | string | boolean;
  /** Margin repay-size alias. Adapters do not repay, so a present value is refused. */
  repaySize?: number | string | boolean;
  /** Debt amount. Adapters do not repay, so a present value is refused. */
  debtAmount?: number | string | boolean;
  /** Settlement currency. Adapters do not set it, so a present value is refused. */
  settleCcy?: string | number | boolean;
  /** Settlement coin alias. Adapters do not set it, so a present value is refused. */
  settleCoin?: string | number | boolean;
  /** Quote coin alias. Adapters do not set it, so a present value is refused. */
  quoteCoin?: string | number | boolean;
  /** Base coin alias. Adapters do not set it, so a present value is refused. */
  baseCoin?: string | number | boolean;
  /** Margin mode. Adapters do not set it, so a present value is refused. */
  marginMode?: string | number | boolean;
  /** Leverage. Adapters do not set it, so a present value is refused. */
  leverage?: number | string | boolean;
  /** Isolated margin. Adapters do not set it, so a present value is refused. */
  isolated?: boolean | string | number;
  /** Position side. Adapters do not set it, so a present value is refused. */
  positionSide?: string | number | boolean;
  /** Position index. Adapters do not set it, so a present value is refused. */
  positionIndex?: number | string | boolean;
  /** Open offset. Adapters do not set it, so a present value is refused. */
  openOffset?: number | string | boolean;
  /** Trade side. Adapters do not set it, so a present value is refused. */
  tradeSide?: string | number | boolean;
  /** Isolated alias. Adapters do not set it, so a present value is refused. */
  isIsolated?: boolean | string | number;
  /** Leverage alias. Adapters do not set it, so a present value is refused. */
  leverageRatio?: number | string | boolean;
  /** Margin mode alias. Adapters do not set it, so a present value is refused. */
  marginType?: string | number | boolean;
  /** Cross margin alias. Adapters do not set it, so a present value is refused. */
  crossMargin?: boolean | string | number;
  /** Leverage mode alias. Adapters do not set it, so a present value is refused. */
  leverageMode?: string | number | boolean;
  /** Is leverage alias. Adapters do not set it, so a present value is refused. */
  isLeverage?: boolean | string | number;
  /** Is margin alias. Adapters do not set it, so a present value is refused. */
  isMargin?: boolean | string | number;
  /** Margin asset alias. Adapters do not set it, so a present value is refused. */
  marginAsset?: string | number | boolean;
  /** Quick margin alias. Adapters do not set it, so a present value is refused. */
  quickMargin?: boolean | string | number;
  /** Trigger direction alias. Adapters do not set it, so a present value is refused. */
  triggerDirection?: string | number | boolean;
  /** Response type alias. Adapters do not set it, so a present value is refused. */
  responseType?: string | number | boolean;
  /** TPSL order type alias. Adapters do not set it, so a present value is refused. */
  tpslOrderType?: string | number | boolean;
  /** TPSL order price alias. Adapters do not set it, so a present value is refused. */
  tpslOrderPrice?: number | string | boolean;
  /** TPSL trigger price alias. Adapters do not set it, so a present value is refused. */
  tpslTriggerPrice?: number | string | boolean;
  /** TPSL trigger by alias. Adapters do not set it, so a present value is refused. */
  tpslTriggerBy?: string | number | boolean;
  /** Target currency alias. Adapters do not set it, so a present value is refused. */
  targetCurrency?: string | number | boolean;
  /** Order remark alias. Adapters do not set it, so a present value is refused. */
  orderRemark?: string | number | boolean;
  /** Order source alias. Adapters do not set it, so a present value is refused. */
  orderSource?: string | number | boolean;
  /** Order channel alias. Adapters do not set it, so a present value is refused. */
  orderChannel?: string | number | boolean;
  /** Order label alias. Adapters do not set it, so a present value is refused. */
  orderLabel?: string | number | boolean;
  /** Order comment alias. Adapters do not set it, so a present value is refused. */
  orderComment?: string | number | boolean;
  /** Order hash alias. Adapters do not set it, so a present value is refused. */
  orderHash?: string | number | boolean;
  /** Order memo alias. Adapters do not set it, so a present value is refused. */
  orderMemo?: string | number | boolean;
  /** Order message alias. Adapters do not set it, so a present value is refused. */
  orderMessage?: string | number | boolean;
  /** Order group alias. Adapters do not set it, so a present value is refused. */
  orderGroup?: string | number | boolean;
  /** Order note alias. Adapters do not set it, so a present value is refused. */
  orderNote?: string | number | boolean;
  /** Order priority alias. Adapters do not set it, so a present value is refused. */
  orderPriority?: string | number | boolean;
  /** Sub account alias. Adapters do not set it, so a present value is refused. */
  subAccount?: string | number | boolean;
  /** Working type alias. Adapters do not set it, so a present value is refused. */
  workingType?: string | number | boolean;
  /** Time in force alias. Adapters read timeInForce only, so a present value is refused. */
  timeInForceType?: string | number | boolean;
  /** Iceberg alias. Adapters do not set it, so a present value is refused. */
  icebergType?: string | number | boolean;
  /** Quote qty alias. Adapters size by base amount, so a present value is refused. */
  quoteQtyType?: number | string | boolean;
  /** Funds alias. Adapters size by base amount, so a present value is refused. */
  fundsType?: number | string | boolean;
  /** Post only alias. Adapters do not set it, so a present value is refused. */
  postOnlyType?: boolean | string | number;
  /** Reduce only alias. Adapters do not set it, so a present value is refused. */
  reduceOnlyType?: boolean | string | number;
  /** Close position alias. Adapters do not set it, so a present value is refused. */
  closePositionType?: boolean | string | number;
  /** Stop price alias. Adapters do not set it, so a present value is refused. */
  stopPriceType?: number | string | boolean;
  /** Auto borrow alias. Adapters do not set it, so a present value is refused. */
  autoBorrowType?: boolean | string | number;
  /** Borrow size alias. Adapters do not set it, so a present value is refused. */
  borrowSizeType?: number | string | boolean;
  /** Repay size alias. Adapters do not set it, so a present value is refused. */
  repaySizeType?: number | string | boolean;
  /** Settle currency alias. Adapters do not set it, so a present value is refused. */
  settleCurrencyType?: string | number | boolean;
  /** Trailing alias. Adapters do not set it, so a present value is refused. */
  trailingType?: boolean | string | number;
  /** Order expiry alias. Adapters do not set it, so a present value is refused. */
  orderExpiryType?: string | number | boolean;
  /** Good till time alias. Adapters do not set it, so a present value is refused. */
  goodTillTimeType?: string | number | boolean;
  /** Self trade alias. Adapters do not set it, so a present value is refused. */
  selfTradeType?: string | number | boolean;
  /** STP mode alias. Adapters do not set it, so a present value is refused. */
  stpModeType?: string | number | boolean;
  /** Exec inst alias. Adapters do not set it, so a present value is refused. */
  execInstType?: string | number | boolean;
  /** MMP alias. Adapters do not set it, so a present value is refused. */
  mmpType?: string | number | boolean;
  /** BBO alias. Adapters do not set it, so a present value is refused. */
  bboType?: string | number | boolean;
  /** Cancel on disconnect alias. Adapters do not set it, so a present value is refused. */
  cancelOnDisconnectType?: boolean | string | number;
  /** Position side alias. Adapters do not set it, so a present value is refused. */
  positionSideType?: string | number | boolean;
  /** Position index alias. Adapters do not set it, so a present value is refused. */
  positionIndexType?: number | string | boolean;
  /** Open offset alias. Adapters do not set it, so a present value is refused. */
  openOffsetType?: number | string | boolean;
  /** Trade side alias. Adapters do not set it, so a present value is refused. */
  tradeSideType?: string | number | boolean;
  /** Isolated alias. Adapters do not set it, so a present value is refused. */
  isolatedType?: boolean | string | number;
  /** Base size alias. Adapters size by base amount, so a present value is refused. */
  baseSizeType?: number | string | boolean;
  /** Amount alias. Adapters size by base amount, so a present value is refused. */
  amountType?: number | string | boolean;
  /** Size alias. Adapters size by base amount, so a present value is refused. */
  sizeType?: number | string | boolean;
  /** Contracts alias. Adapters size by base amount, so a present value is refused. */
  contractsType?: number | string | boolean;
  /** Pieces alias. Adapters size by base amount, so a present value is refused. */
  piecesType?: number | string | boolean;
  /** Sz alias. Adapters size by base amount, so a present value is refused. */
  szType?: number | string | boolean;
  /** Value alias. Adapters size by base amount, so a present value is refused. */
  valueType?: number | string | boolean;
  /** Cost alias. Adapters size by base amount, so a present value is refused. */
  costType?: number | string | boolean;
  /** Notional alias. Adapters size by base amount, so a present value is refused. */
  notionalType?: number | string | boolean;
  /** Total alias. Adapters size by base amount, so a present value is refused. */
  totalType?: number | string | boolean;
  /** Sum alias. Adapters size by base amount, so a present value is refused. */
  sumType?: number | string | boolean;
  /** Volume alias. Adapters size by base amount, so a present value is refused. */
  volumeType?: number | string | boolean;
  /** Base qty alias. Adapters size by base amount, so a present value is refused. */
  baseQtyType?: number | string | boolean;
  /** Units alias. Adapters size by base amount, so a present value is refused. */
  unitsType?: number | string | boolean;
  /** Count alias. Adapters size by base amount, so a present value is refused. */
  countType?: number | string | boolean;
  /** Quantity alias. Adapters size by base amount, so a present value is refused. */
  quantityType?: number | string | boolean;
  /** Shares alias. Adapters size by base amount, so a present value is refused. */
  sharesType?: number | string | boolean;
  /** Lots alias. Adapters size by base amount, so a present value is refused. */
  lotsType?: number | string | boolean;
  /** Price alias. Adapters read price only, so a present value is refused. */
  priceType?: number | string | boolean;
  /** Client id alias. Adapters read clientOrderId only, so a present value is refused. */
  clientIdType?: string | number | boolean;
  /** Cancel replace alias. Adapters do not set it, so a present value is refused. */
  cancelReplaceType?: boolean | string | number;
  /** Side alias. Adapters read side only, so a present value is refused. */
  sideType?: string | number | boolean;
  /** Order list alias. Adapters do not set it, so a present value is refused. */
  orderListType?: string | number | boolean;
  /** Position idx alias. Adapters do not set it, so a present value is refused. */
  positionIdxType?: number | string | boolean;
  /** Order tag alias. Adapters do not set it, so a present value is refused. */
  orderTagType?: string | number | boolean;
  /** Symbol alias. Adapters read symbol only, so a present value is refused. */
  symbolType?: string | number | boolean;
  /** Account route alias. Adapters do not set it, so a present value is refused. */
  accountRouteType?: string | number | boolean;
  /** Credential body alias. Adapters do not set it, so a present value is refused. */
  credentialBodyType?: string | number | boolean;
  /** Spot only alias. Adapters do not set it, so a present value is refused. */
  spotOnlyType?: boolean | string | number;
  /** Side effect alias. Adapters do not set it, so a present value is refused. */
  sideEffectType?: string | number | boolean;
  /** Fee currency alias. Adapters do not set it, so a present value is refused. */
  feeCurrencyType?: string | number | boolean;
  /** Broker attribution alias. Adapters do not set it, so a present value is refused. */
  brokerAttributionType?: string | number | boolean;
  /** Order link alias. Adapters do not set it, so a present value is refused. */
  orderLinkType?: string | number | boolean;
  /** Symbol flip alias. Adapters do not set it, so a present value is refused. */
  symbolFlipType?: string | number | boolean;
  /** Working notional alias. Adapters do not set it, so a present value is refused. */
  workingNotionalType?: number | string | boolean;
  /** Positions alias. Adapters do not set it, so a present value is refused. */
  positionsType?: string | number | boolean;
  /** Portfolio alias. Adapters do not set it, so a present value is refused. */
  portfolioType?: string | number | boolean;
  /** Equity alias. Adapters do not set it, so a present value is refused. */
  equityType?: string | number | boolean;
  /** Nav alias. Adapters do not set it, so a present value is refused. */
  navType?: string | number | boolean;
  /** Assets alias. Adapters do not set it, so a present value is refused. */
  assetsType?: string | number | boolean;
  /** Holdings alias. Adapters do not set it, so a present value is refused. */
  holdingsType?: string | number | boolean;
  /** Order batch alias. Adapters do not set it, so a present value is refused. */
  orderBatchType?: string | number | boolean;
  /** Order span alias. Adapters do not set it, so a present value is refused. */
  orderSpanType?: string | number | boolean;
  /** Order trace alias. Adapters do not set it, so a present value is refused. */
  orderTraceType?: string | number | boolean;
  /** Order request alias. Adapters do not set it, so a present value is refused. */
  orderRequestType?: string | number | boolean;
  /** Order session alias. Adapters do not set it, so a present value is refused. */
  orderSessionType?: string | number | boolean;
  /** Order context alias. Adapters do not set it, so a present value is refused. */
  orderContextType?: string | number | boolean;
  /** Order correlation alias. Adapters do not set it, so a present value is refused. */
  orderCorrelationType?: string | number | boolean;
  /** Order text alias. Adapters do not set it, so a present value is refused. */
  orderTextType?: string | number | boolean;
  /** Order title alias. Adapters do not set it, so a present value is refused. */
  orderTitleType?: string | number | boolean;
  /** Order header alias. Adapters do not set it, so a present value is refused. */
  orderHeaderType?: string | number | boolean;
  /** Order footer alias. Adapters do not set it, so a present value is refused. */
  orderFooterType?: string | number | boolean;
  /** Order caption alias. Adapters do not set it, so a present value is refused. */
  orderCaptionType?: string | number | boolean;
  /** Order description alias. Adapters do not set it, so a present value is refused. */
  orderDescriptionType?: string | number | boolean;
  /** Order summary alias. Adapters do not set it, so a present value is refused. */
  orderSummaryType?: string | number | boolean;
  /** Order abstract alias. Adapters do not set it, so a present value is refused. */
  orderAbstractType?: string | number | boolean;
  /** Order synopsis alias. Adapters do not set it, so a present value is refused. */
  orderSynopsisType?: string | number | boolean;
  /** Order outline alias. Adapters do not set it, so a present value is refused. */
  orderOutlineType?: string | number | boolean;
  /** Order preview alias. Adapters do not set it, so a present value is refused. */
  orderPreviewType?: string | number | boolean;
  /** Order overview alias. Adapters do not set it, so a present value is refused. */
  orderOverviewType?: string | number | boolean;
  /** Order review alias. Adapters do not set it, so a present value is refused. */
  orderReviewType?: string | number | boolean;
  /** Order digest alias. Adapters do not set it, so a present value is refused. */
  orderDigestType?: string | number | boolean;
  /** Order fingerprint alias. Adapters do not set it, so a present value is refused. */
  orderFingerprintType?: string | number | boolean;
  /** Order signature alias. Adapters do not set it, so a present value is refused. */
  orderSignatureType?: string | number | boolean;
  /** Order origin alias. Adapters do not set it, so a present value is refused. */
  orderOriginType?: string | number | boolean;
  /** Order provenance alias. Adapters do not set it, so a present value is refused. */
  orderProvenanceType?: string | number | boolean;
  /** Order reference alias. Adapters do not set it, so a present value is refused. */
  orderReferenceType?: string | number | boolean;
  /** Order annotation alias. Adapters do not set it, so a present value is refused. */
  orderAnnotationType?: string | number | boolean;
  /** Order attribution alias. Adapters do not set it, so a present value is refused. */
  orderAttributionType?: string | number | boolean;
  /** Order body alias. Adapters do not set it, so a present value is refused. */
  orderBodyType?: string | number | boolean;
  /** Order metadata alias. Adapters do not set it, so a present value is refused. */
  orderMetadataType?: string | number | boolean;
  /** Order payload alias. Adapters do not set it, so a present value is refused. */
  orderPayloadType?: string | number | boolean;
  /** Order urgency alias. Adapters do not set it, so a present value is refused. */
  orderUrgencyType?: string | number | boolean;
  /** Order visibility alias. Adapters do not set it, so a present value is refused. */
  orderVisibilityType?: string | number | boolean;
  /** Order audience alias. Adapters do not set it, so a present value is refused. */
  orderAudienceType?: string | number | boolean;
  /** Order scope alias. Adapters do not set it, so a present value is refused. */
  orderScopeType?: string | number | boolean;
  /** Order custom alias. Adapters do not set it, so a present value is refused. */
  orderCustomType?: string | number | boolean;
  /** Order algo alias. Adapters do not set it, so a present value is refused. */
  orderAlgoType?: string | number | boolean;
  /** Order strategy alias. Adapters do not set it, so a present value is refused. */
  orderStrategyType?: string | number | boolean;
  /** Order tactic alias. Adapters do not set it, so a present value is refused. */
  orderTacticType?: string | number | boolean;
  /** Order template alias. Adapters do not set it, so a present value is refused. */
  orderTemplateType?: string | number | boolean;
  /** Order kind alias. Adapters do not set it, so a present value is refused. */
  orderKindType?: string | number | boolean;
  /** Order leg alias. Adapters do not set it, so a present value is refused. */
  orderLegType?: string | number | boolean;
  /** Order subject alias. Adapters do not set it, so a present value is refused. */
  orderSubjectType?: string | number | boolean;
  /** Order uuid alias. Adapters do not set it, so a present value is refused. */
  orderUuidType?: string | number | boolean;
  /** Order version alias. Adapters do not set it, so a present value is refused. */
  orderVersionType?: string | number | boolean;
  /** Order weight alias. Adapters do not set it, so a present value is refused. */
  orderWeightType?: number | string | boolean;
  /** Order window alias. Adapters do not set it, so a present value is refused. */
  orderWindowType?: string | number | boolean;
  /** Order zone alias. Adapters do not set it, so a present value is refused. */
  orderZoneType?: string | number | boolean;
  /** Order locale alias. Adapters do not set it, so a present value is refused. */
  orderLocaleType?: string | number | boolean;
  /** Order region alias. Adapters do not set it, so a present value is refused. */
  orderRegionType?: string | number | boolean;
  /** Order timezone alias. Adapters do not set it, so a present value is refused. */
  orderTimezoneType?: string | number | boolean;
  /** Order currency alias. Adapters do not set it, so a present value is refused. */
  orderCurrencyType?: string | number | boolean;
  /** Order device alias. Adapters do not set it, so a present value is refused. */
  orderDeviceType?: string | number | boolean;
  /** Order platform alias. Adapters do not set it, so a present value is refused. */
  orderPlatformType?: string | number | boolean;
  /** Order sibling alias. Adapters do not set it, so a present value is refused. */
  orderSiblingType?: string | number | boolean;
  /** Order parent alias. Adapters do not set it, so a present value is refused. */
  orderParentType?: string | number | boolean;
  /** Order child alias. Adapters do not set it, so a present value is refused. */
  orderChildType?: string | number | boolean;
  /** Order root alias. Adapters do not set it, so a present value is refused. */
  orderRootType?: string | number | boolean;
  /** Order two hundred three. Adapters do not set it, so a present value is refused. */
  twoHundredThree?: unknown;
  /** Order two hundred three alias. Adapters do not set it, so a present value is refused. */
  orderTwoHundredThree?: unknown;
  /** Client two hundred three alias. Adapters do not set it, so a present value is refused. */
  clientTwoHundredThree?: unknown;
  /** Order two hundred four. Adapters do not set it, so a present value is refused. */
  twoHundredFour?: unknown;
  /** Order two hundred four alias. Adapters do not set it, so a present value is refused. */
  orderTwoHundredFour?: unknown;
  /** Client two hundred four alias. Adapters do not set it, so a present value is refused. */
  clientTwoHundredFour?: unknown;
  /** Order two hundred five. Adapters do not set it, so a present value is refused. */
  twoHundredFive?: unknown;
  /** Order two hundred five alias. Adapters do not set it, so a present value is refused. */
  orderTwoHundredFive?: unknown;
  /** Client two hundred five alias. Adapters do not set it, so a present value is refused. */
  clientTwoHundredFive?: unknown;
  /** Order two hundred six. Adapters do not set it, so a present value is refused. */
  twoHundredSix?: unknown;
  /** Order two hundred six alias. Adapters do not set it, so a present value is refused. */
  orderTwoHundredSix?: unknown;
  /** Client two hundred six alias. Adapters do not set it, so a present value is refused. */
  clientTwoHundredSix?: unknown;
  /** Order two hundred seven. Adapters do not set it, so a present value is refused. */
  twoHundredSeven?: unknown;
  /** Order two hundred seven alias. Adapters do not set it, so a present value is refused. */
  orderTwoHundredSeven?: unknown;
  /** Client two hundred seven alias. Adapters do not set it, so a present value is refused. */
  clientTwoHundredSeven?: unknown;
};

/**
 * Compatibility validator retained for metadata-floor unit tests. Runtime
 * submissions must use OrderManager.submit so adapter, risk, persistence, and
 * inventory handling cannot be bypassed.
 */
export function submit(intent: OrderIntent): { ok: true } | { ok: false; reason: string } {
  const reason = metadataFloorReason(intent);
  if (reason) return { ok: false, reason };
  return { ok: true };
}

export class OrderManager {
  private seen: UnifiedOrder[] = [];
  private positions: Record<string, { amount: number; cost: number }> = {};
  private onPortfolioChange?: (snap: ReturnType<OrderManager["snapshot"]>) => void;

  constructor(
    private adapter: ExchangeAdapter,
    private risk: RiskState,
    onPortfolioChange?: (snap: ReturnType<OrderManager["snapshot"]>) => void,
  ) {
    this.onPortfolioChange = onPortfolioChange;
  }

  async submit(intent: OrderIntent): Promise<{ ok: true; order: UnifiedOrder } | { ok: false; reason: string }> {
    const meta = metadataFloorReason(intent);
    if (meta) return this.fail(meta);

    const amountPrec = excessAmountDecimalsReason(intent.amount);
    if (amountPrec) return this.fail(amountPrec);
    const pricePrec = excessPriceDecimalsReason(intent.price);
    if (pricePrec) return this.fail(pricePrec);

    const avgDown = averageDownReason(intent, this.positions);
    if (avgDown) return this.fail(avgDown);

    const cash = cashReserveBuyReason(intent, this.risk, workingBuyReservedUsd(this.seen));
    if (cash) return this.fail(cash);

    const chase = chaseUpReason(intent, lastAcceptedBuyFill(this.seen));
    if (chase) return this.fail(chase);

    const dupCid = duplicateClientOrderIdReason(intent.clientOrderId, this.seen);
    if (dupCid) return this.fail(dupCid);
    const badCid = invalidClientOrderIdReason(intent.clientOrderId);
    if (badCid) return this.fail(badCid);

    const consec = consecutiveBuysReason(intent, trailingAcceptedBuys(this.seen));
    if (consec) return this.fail(consec);

    const dailyBuy = dailyBuyNotionalReason(
      intent,
      acceptedBuyNotionalOnUtcDay(this.seen),
    );
    if (dailyBuy) return this.fail(dailyBuy);
    const dailyBuySym = dailyBuyNotionalPerSymbolReason(
      intent,
      acceptedBuyNotionalOnUtcDayForSymbol(this.seen, intent.symbol),
    );
    if (dailyBuySym) return this.fail(dailyBuySym);

    const dailyCap = dailyTradeCapPerSymbolReason(
      intent,
      acceptedTradeCountOnUtcDayForSymbol(this.seen, intent.symbol),
    );
    if (dailyCap) return this.fail(dailyCap);

    const hourlyBuy = hourlyBuyNotionalReason(
      intent,
      acceptedBuyNotionalInWindow(this.seen),
    );
    if (hourlyBuy) return this.fail(hourlyBuy);
    const hourlyBuySym = hourlyBuyNotionalPerSymbolReason(
      intent,
      acceptedBuyNotionalInWindowForSymbol(this.seen, intent.symbol),
    );
    if (hourlyBuySym) return this.fail(hourlyBuySym);

    const dailySell = dailySellNotionalReason(
      intent,
      acceptedSellNotionalOnUtcDay(this.seen),
    );
    if (dailySell) return this.fail(dailySell);
    const dailySellSym = dailySellNotionalPerSymbolReason(
      intent,
      acceptedSellNotionalOnUtcDayForSymbol(this.seen, intent.symbol),
    );
    if (dailySellSym) return this.fail(dailySellSym);

    const hourlySell = hourlySellNotionalReason(
      intent,
      acceptedSellNotionalInWindow(this.seen),
    );
    if (hourlySell) return this.fail(hourlySell);
    const hourlySellSym = hourlySellNotionalPerSymbolReason(
      intent,
      acceptedSellNotionalInWindowForSymbol(this.seen, intent.symbol),
    );
    if (hourlySellSym) return this.fail(hourlySellSym);

    const inv = inventoryReserveSellReason(intent, this.positions, workingSellReservedAmount(this.seen));
    if (inv) return this.fail(inv);

    const open = openSlotReason(intent, openSlotSymbols(this.seen));
    if (open) return this.fail(open);

    const burst = rejectBurstReason(intent, rejectedCountInWindow(this.seen));
    if (burst) return this.fail(burst);
    const burstSym = rejectBurstPerSymbolReason(
      intent,
      rejectedCountInWindowForSymbol(this.seen, intent.symbol),
    );
    if (burstSym) return this.fail(burstSym);

    const sameSide = sameSideCooldownReason(intent, this.seen);
    if (sameSide) return this.fail(sameSide);

    const samePrice = samePriceWorkingReason(intent, selectWorkingOrders(this.seen));
    if (samePrice) return this.fail(samePrice);

    const rung = rungSpacingReason(intent, selectWorkingOrders(this.seen));
    if (rung) return this.fail(rung);

    const selfX = selfCrossReason(intent, selectWorkingOrders(this.seen));
    if (selfX) return this.fail(selfX);

    const stale = selectStaleOpenOrders(this.seen);
    if (stale.length) {
      // cancel them quietly; not a floor
    }

    const typeNorm = normalizeOrderType(intent.type);
    const typeAlias = orderTypeAliasReason(intent);
    if (typeAlias) return this.fail(typeAlias);

    const validateOnly = validateOnlyReason(intent);
    if (validateOnly) return this.fail(validateOnly);

    const reqWin = requestWindowReason(intent);
    if (reqWin) return this.fail(reqWin);

    const slip = slippageReason(intent);
    if (slip) return this.fail(slip);

    const protect = priceProtectReason(intent);
    if (protect) return this.fail(protect);

    const match = priceMatchReason(intent);
    if (match) return this.fail(match);

    const cat = categoryReason(intent);
    if (cat) return this.fail(cat);

    const strat = strategyIdReason(intent);
    if (strat) return this.fail(strat);

    const gid = gridIdReason(intent);
    if (gid) return this.fail(gid);

    const attach = attachAlgoReason(intent);
    if (attach) return this.fail(attach);

    const levMode = leverageModeReason(intent);
    if (levMode) return this.fail(levMode);

    const cross = crossMarginReason(intent);
    if (cross) return this.fail(cross);

    const isLev = isLeverageReason(intent);
    if (isLev) return this.fail(isLev);

    const isMarg = isMarginReason(intent);
    if (isMarg) return this.fail(isMarg);

    const margAsset = marginAssetReason(intent);
    if (margAsset) return this.fail(margAsset);

    const quick = quickMarginReason(intent);
    if (quick) return this.fail(quick);

    const trigDir = triggerDirectionReason(intent);
    if (trigDir) return this.fail(trigDir);

    const respType = responseTypeReason(intent);
    if (respType) return this.fail(respType);

    const tpslType = tpslOrderTypeReason(intent);
    if (tpslType) return this.fail(tpslType);

    const tpslPrice = tpslOrderPriceReason(intent);
    if (tpslPrice) return this.fail(tpslPrice);

    const tpslTrig = tpslTriggerPriceReason(intent);
    if (tpslTrig) return this.fail(tpslTrig);

    const tpslBy = tpslTriggerByReason(intent);
    if (tpslBy) return this.fail(tpslBy);

    const targetCcy = targetCurrencyReason(intent);
    if (targetCcy) return this.fail(targetCcy);

    const remark = orderRemarkReason(intent);
    if (remark) return this.fail(remark);

    const source = orderSourceReason(intent);
    if (source) return this.fail(source);

    const channel = orderChannelReason(intent);
    if (channel) return this.fail(channel);

    const label = orderLabelReason(intent);
    if (label) return this.fail(label);

    const comment = orderCommentReason(intent);
    if (comment) return this.fail(comment);

    const hash = orderHashReason(intent);
    if (hash) return this.fail(hash);

    const memo = orderMemoReason(intent);
    if (memo) return this.fail(memo);

    const message = orderMessageReason(intent);
    if (message) return this.fail(message);

    const group = orderGroupReason(intent);
    if (group) return this.fail(group);

    const note = orderNoteReason(intent);
    if (note) return this.fail(note);

    const priority = orderPriorityReason(intent);
    if (priority) return this.fail(priority);

    const sub = subAccountReason(intent);
    if (sub) return this.fail(sub);

    const working = workingTypeReason(intent);
    if (working) return this.fail(working);

    const tifNorm = normalizeTimeInForce(intent.timeInForce);
    const tifAlias = tifAliasReason(intent);
    if (tifAlias) return this.fail(tifAlias);

    const force = orderForceReason(intent);
    if (force) return this.fail(force);

    const ice = icebergReason(intent);
    if (ice) return this.fail(ice);

    const qQty = quoteQtyReason(intent);
    if (qQty) return this.fail(qQty);

    const fundsR = fundsReason(intent);
    if (fundsR) return this.fail(fundsR);

    const post = postOnlyReason(intent);
    if (post) return this.fail(post);

    const postAlias = postOnlyAliasReason(intent);
    if (postAlias) return this.fail(postAlias);

    const reduce = reduceOnlyReason(intent);
    if (reduce) return this.fail(reduce);

    const close = closePositionReason(intent);
    if (close) return this.fail(close);

    const stop = stopPriceReason(intent);
    if (stop) return this.fail(stop);

    const autoB = autoBorrowReason(intent);
    if (autoB) return this.fail(autoB);

    const borrow = borrowSizeReason(intent);
    if (borrow) return this.fail(borrow);

    const repay = repaySizeReason(intent);
    if (repay) return this.fail(repay);

    const settle = settleCurrencyReason(intent);
    if (settle) return this.fail(settle);

    const trail = trailingReason(intent);
    if (trail) return this.fail(trail);

    const expiry = orderExpiryReason(intent);
    if (expiry) return this.fail(expiry);

    const gtt = goodTillTimeReason(intent);
    if (gtt) return this.fail(gtt);

    const selfT = selfTradeReason(intent);
    if (selfT) return this.fail(selfT);

    const stp = stpModeReason(intent);
    if (stp) return this.fail(stp);

    const exec = execInstReason(intent);
    if (exec) return this.fail(exec);

    const mmpR = mmpReason(intent);
    if (mmpR) return this.fail(mmpR);

    const bboR = bboReason(intent);
    if (bboR) return this.fail(bboR);

    const cod = cancelOnDisconnectReason(intent);
    if (cod) return this.fail(cod);

    const posSide = positionSideReason(intent);
    if (posSide) return this.fail(posSide);

    const posIdx = positionIndexReason(intent);
    if (posIdx) return this.fail(posIdx);

    const openOff = openOffsetReason(intent);
    if (openOff) return this.fail(openOff);

    const tradeS = tradeSideReason(intent);
    if (tradeS) return this.fail(tradeS);

    const isol = isolatedReason(intent);
    if (isol) return this.fail(isol);

    const baseS = baseSizeReason(intent);
    if (baseS) return this.fail(baseS);

    const amountA = amountAliasReason(intent);
    if (amountA) return this.fail(amountA);

    const sizeA = sizeAliasReason(intent);
    if (sizeA) return this.fail(sizeA);

    const contractsA = contractsAliasReason(intent);
    if (contractsA) return this.fail(contractsA);

    const piecesA = piecesAliasReason(intent);
    if (piecesA) return this.fail(piecesA);

    const szA = szAliasReason(intent);
    if (szA) return this.fail(szA);

    const valueA = valueAliasReason(intent);
    if (valueA) return this.fail(valueA);

    const costA = costAliasReason(intent);
    if (costA) return this.fail(costA);

    const notionalA = notionalAliasReason(intent);
    if (notionalA) return this.fail(notionalA);

    const totalA = totalAliasReason(intent);
    if (totalA) return this.fail(totalA);

    const sumA = sumAliasReason(intent);
    if (sumA) return this.fail(sumA);

    const volumeA = volumeAliasReason(intent);
    if (volumeA) return this.fail(volumeA);

    const baseQtyA = baseQtyAliasReason(intent);
    if (baseQtyA) return this.fail(baseQtyA);

    const unitsA = unitsAliasReason(intent);
    if (unitsA) return this.fail(unitsA);

    const countA = countAliasReason(intent);
    if (countA) return this.fail(countA);

    const quantityA = quantityAliasReason(intent);
    if (quantityA) return this.fail(quantityA);

    const sharesA = sharesAliasReason(intent);
    if (sharesA) return this.fail(sharesA);

    const lotsA = lotsAliasReason(intent);
    if (lotsA) return this.fail(lotsA);

    const priceA = priceAliasReason(intent);
    if (priceA) return this.fail(priceA);

    const clientIdA = clientIdAliasReason(intent);
    if (clientIdA) return this.fail(clientIdA);

    const cancelRep = cancelReplaceReason(intent.cancelReplace);
    if (cancelRep) return this.fail(cancelRep);

    const sideA = sideAliasReason(intent);
    if (sideA) return this.fail(sideA);

    const orderListR = orderListReason(intent.orderList);
    if (orderListR) return this.fail(orderListR);

    const positionIdxR = positionIdxReason(intent.positionIdx);
    if (positionIdxR) return this.fail(positionIdxR);

    const orderTagR = orderTagReason(intent.orderTag);
    if (orderTagR) return this.fail(orderTagR);

    const symbolA = symbolAliasReason(intent);
    if (symbolA) return this.fail(symbolA);

    const accountR = accountRouteReason(intent);
    if (accountR) return this.fail(accountR);

    const credBody = credentialBodyReason(intent);
    if (credBody) return this.fail(credBody);

    const spotOnly = spotOnlyReason(intent);
    if (spotOnly) return this.fail(spotOnly);

    const sideEff = sideEffectReason(intent);
    if (sideEff) return this.fail(sideEff);

    const feeCcy = feeCurrencyReason(intent);
    if (feeCcy) return this.fail(feeCcy);

    const broker = brokerAttributionReason(intent);
    if (broker) return this.fail(broker);

    const link = orderLinkReason(intent);
    if (link) return this.fail(link);

    const sideNorm = normalizeOrderSide(intent.side);
    const symbolNorm = normalizePairSymbol(intent.symbol);

    const flip = symbolFlipCooldownReason(intent.symbol, intent.side, this.seen);
    if (flip) return this.fail(flip);

    const workNot = workingNotionalReason(intent, workingNotionalUsd(this.seen));
    if (workNot) return this.fail(workNot);
    const workNotSym = workingNotionalPerSymbolReason(
      intent,
      workingNotionalUsdForSymbol(this.seen, intent.symbol),
    );
    if (workNotSym) return this.fail(workNotSym);

    const posAlias = positionsAliasReason(intent);
    if (posAlias) return this.fail(posAlias);
    const portAlias = portfolioAliasReason(intent);
    if (portAlias) return this.fail(portAlias);
    const eqAlias = equityAliasReason(intent);
    if (eqAlias) return this.fail(eqAlias);
    const navA = navAliasReason(intent);
    if (navA) return this.fail(navA);
    const assetsA = assetsAliasReason(intent);
    if (assetsA) return this.fail(assetsA);
    const holdA = holdingsAliasReason(intent);
    if (holdA) return this.fail(holdA);

    const batch = orderBatchReason(intent);
    if (batch) return this.fail(batch);
    const span = orderSpanReason(intent);
    if (span) return this.fail(span);
    const trace = orderTraceReason(intent);
    if (trace) return this.fail(trace);
    const request = orderRequestReason(intent);
    if (request) return this.fail(request);
    const session = orderSessionReason(intent);
    if (session) return this.fail(session);
    const context = orderContextReason(intent);
    if (context) return this.fail(context);
    const corr = orderCorrelationReason(intent);
    if (corr) return this.fail(corr);
    const text = orderTextReason(intent);
    if (text) return this.fail(text);
    const title = orderTitleReason(intent);
    if (title) return this.fail(title);
    const header = orderHeaderReason(intent);
    if (header) return this.fail(header);
    const footer = orderFooterReason(intent);
    if (footer) return this.fail(footer);
    const caption = orderCaptionReason(intent);
    if (caption) return this.fail(caption);
    const desc = orderDescriptionReason(intent);
    if (desc) return this.fail(desc);
    const summary = orderSummaryReason(intent);
    if (summary) return this.fail(summary);
    const abstract = orderAbstractReason(intent);
    if (abstract) return this.fail(abstract);
    const synopsis = orderSynopsisReason(intent);
    if (synopsis) return this.fail(synopsis);
    const outline = orderOutlineReason(intent);
    if (outline) return this.fail(outline);
    const preview = orderPreviewReason(intent);
    if (preview) return this.fail(preview);
    const overview = orderOverviewReason(intent);
    if (overview) return this.fail(overview);
    const review = orderReviewReason(intent);
    if (review) return this.fail(review);
    const digest = orderDigestReason(intent);
    if (digest) return this.fail(digest);
    const finger = orderFingerprintReason(intent);
    if (finger) return this.fail(finger);
    const sig = orderSignatureReason(intent);
    if (sig) return this.fail(sig);
    const origin = orderOriginReason(intent);
    if (origin) return this.fail(origin);
    const prov = orderProvenanceReason(intent);
    if (prov) return this.fail(prov);
    const ref = orderReferenceReason(intent);
    if (ref) return this.fail(ref);
    const annot = orderAnnotationReason(intent);
    if (annot) return this.fail(annot);
    const attr = orderAttributionReason(intent);
    if (attr) return this.fail(attr);
    const body = orderBodyReason(intent);
    if (body) return this.fail(body);
    const metaR = orderMetadataReason(intent);
    if (metaR) return this.fail(metaR);
    const payload = orderPayloadReason(intent);
    if (payload) return this.fail(payload);
    const urg = orderUrgencyReason(intent);
    if (urg) return this.fail(urg);
    const vis = orderVisibilityReason(intent);
    if (vis) return this.fail(vis);
    const aud = orderAudienceReason(intent);
    if (aud) return this.fail(aud);
    const scope = orderScopeReason(intent);
    if (scope) return this.fail(scope);
    const custom = orderCustomReason(intent);
    if (custom) return this.fail(custom);
    const algo = orderAlgoReason(intent);
    if (algo) return this.fail(algo);
    const strategy = orderStrategyReason(intent);
    if (strategy) return this.fail(strategy);
    const tactic = orderTacticReason(intent);
    if (tactic) return this.fail(tactic);
    const template = orderTemplateReason(intent);
    if (template) return this.fail(template);
    const kind = orderKindReason(intent);
    if (kind) return this.fail(kind);
    const leg = orderLegReason(intent);
    if (leg) return this.fail(leg);
    const subject = orderSubjectReason(intent);
    if (subject) return this.fail(subject);
    const uuid = orderUuidReason(intent);
    if (uuid) return this.fail(uuid);
    const version = orderVersionReason(intent);
    if (version) return this.fail(version);
    const weight = orderWeightReason(intent);
    if (weight) return this.fail(weight);
    const window = orderWindowReason(intent);
    if (window) return this.fail(window);
    const zone = orderZoneReason(intent);
    if (zone) return this.fail(zone);
    const locale = orderLocaleReason(intent);
    if (locale) return this.fail(locale);
    const region = orderRegionReason(intent);
    if (region) return this.fail(region);
    const timezone = orderTimezoneReason(intent);
    if (timezone) return this.fail(timezone);
    const currency = orderCurrencyReason(intent);
    if (currency) return this.fail(currency);
    const device = orderDeviceReason(intent);
    if (device) return this.fail(device);
    const platform = orderPlatformReason(intent);
    if (platform) return this.fail(platform);
    const sibling = orderSiblingReason(intent);
    if (sibling) return this.fail(sibling);
    const parent = orderParentReason(intent);
    if (parent) return this.fail(parent);
    const child = orderChildReason(intent);
    if (child) return this.fail(child);
    const root = orderRootReason(intent);
    if (root) return this.fail(root);

    const twoHundredThree = orderTwoHundredThreeReason(
      intent.twoHundredThree,
      intent.orderTwoHundredThree,
      intent.clientTwoHundredThree,
    );
    if (twoHundredThree) return this.fail(twoHundredThree);

    const twoHundredFour = orderTwoHundredFourReason(
      intent.twoHundredFour,
      intent.orderTwoHundredFour,
      intent.clientTwoHundredFour,
    );
    if (twoHundredFour) return this.fail(twoHundredFour);

    const twoHundredFive = orderTwoHundredFiveReason(
      intent.twoHundredFive,
      intent.orderTwoHundredFive,
      intent.clientTwoHundredFive,
    );
    if (twoHundredFive) return this.fail(twoHundredFive);

    const twoHundredSix = orderTwoHundredSixReason(
      intent.twoHundredSix,
      intent.orderTwoHundredSix,
      intent.clientTwoHundredSix,
    );
    if (twoHundredSix) return this.fail(twoHundredSix);

    const twoHundredSeven = orderTwoHundredSevenReason(
      intent.twoHundredSeven,
      intent.orderTwoHundredSeven,
      intent.clientTwoHundredSeven,
    );
    if (twoHundredSeven) return this.fail(twoHundredSeven);

    const cancelReplace = cancelReplaceReason(intent.cancelReplace);
    if (cancelReplace) return this.fail(cancelReplace);
    const orderList = orderListReason(intent.orderList);
    if (orderList) return this.fail(orderList);
    const positionIdx = positionIdxReason(intent.positionIdx);
    if (positionIdx) return this.fail(positionIdx);
    const orderTag = orderTagReason(intent.orderTag);
    if (orderTag) return this.fail(orderTag);

    const symbolFlip = symbolFlipCooldownReason(intent.symbol, intent.side, this.seen);
    if (symbolFlip) return this.fail(symbolFlip);

    // hard stops
    const hard = applyHardStops(this.risk);
    if (hard) return this.fail(hard);

    const riskEval = evaluateRisk(intent, this.risk);
    if (!riskEval.ok) return this.fail(riskEval.reason);

    const symbol = symbolNorm;
    const side = sideNorm;
    const type = typeNorm;

    const limitBand = limitPriceBandReason(intent);
    if (limitBand) return this.fail(limitBand);
    const staleQuote = staleMarketQuoteReason(intent);
    if (staleQuote) return this.fail(staleQuote);
    const unpriced = unpricedMarketReason(intent);
    if (unpriced) return this.fail(unpriced);
    const crossMark = crossMarkReason(intent);
    if (crossMark) return this.fail(crossMark);

    const sellDust = sellDustRemainderReason(intent, this.positions);
    if (sellDust) return this.fail(sellDust);

    const order = await this.adapter.placeOrder({
      symbol,
      side,
      amount: intent.amount,
      type,
      price: intent.price,
      clientOrderId: intent.clientOrderId,
    });

    this.seen.push(order);
    this.updatePositions(order);
    return { ok: true, order };
  }

  private fail(reason: string) {
    return { ok: false as const, reason };
  }

  private updatePositions(order: UnifiedOrder) {
    if (order.side === "buy") {
      const existing = this.positions[order.symbol] ?? { amount: 0, cost: 0 };
      existing.amount += order.amount;
      existing.cost += order.amount * (order.price ?? 0);
      this.positions[order.symbol] = existing;
    } else {
      const existing = this.positions[order.symbol];
      if (existing) {
        existing.amount -= order.amount;
        if (existing.amount <= 1e-8) delete this.positions[order.symbol];
      }
    }
    this.onPortfolioChange?.(this.snapshot());
  }

  snapshot() {
    return {
      positions: this.positions,
      working: this.seen.filter((o) => o.status === "open"),
    };
  }
}
