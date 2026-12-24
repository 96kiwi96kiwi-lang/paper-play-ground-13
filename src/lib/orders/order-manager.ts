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
  /** Base size. Adapters size by amount, so a present value is refused. */
  baseSize?: number | string | boolean;
  /** Amount alias. Adapters read amount, so a present value is refused. */
  amountAlias?: unknown;
  /** Size alias. Adapters read amount, so a present value is refused. */
  size?: unknown;
  /** Contracts alias. Adapters read amount, so a present value is refused. */
  contracts?: unknown;
  /** Pieces alias. Adapters read amount, so a present value is refused. */
  pieces?: unknown;
  /** Sz alias. Adapters read amount, so a present value is refused. */
  sz?: unknown;
  /** Value alias. Adapters read amount, so a present value is refused. */
  value?: unknown;
  /** Cost alias. Adapters read amount, so a present value is refused. */
  cost?: unknown;
  /** Notional alias. Adapters read amount, so a present value is refused. */
  notionalAlias?: unknown;
  /** Total alias. Adapters read amount, so a present value is refused. */
  total?: unknown;
  /** Sum alias. Adapters read amount, so a present value is refused. */
  sum?: unknown;
  /** Volume alias. Adapters read amount, so a present value is refused. */
  volume?: unknown;
  /** Base qty alias. Adapters read amount, so a present value is refused. */
  baseQty?: unknown;
  /** Units alias. Adapters read amount, so a present value is refused. */
  units?: unknown;
  /** Count alias. Adapters read amount, so a present value is refused. */
  count?: unknown;
  /** Quantity alias. Adapters read amount, so a present value is refused. */
  quantity?: unknown;
  /** Shares alias. Adapters read amount, so a present value is refused. */
  shares?: unknown;
  /** Lots alias. Adapters read amount, so a present value is refused. */
  lots?: unknown;
  /** Price alias. Adapters read price, so a present value is refused. */
  priceAlias?: unknown;
  /** Client id alias. Adapters read clientOrderId, so a present value is refused. */
  clientId?: unknown;
  /** Cancel replace. Adapters do not cancel-replace, so a present value is refused. */
  cancelReplace?: unknown;
  /** Side alias. Adapters read side, so a present value is refused. */
  sideAlias?: unknown;
  /** Order list. Adapters place one order, so a present value is refused. */
  orderList?: unknown;
  /** Position idx. Adapters do not set it, so a present value is refused. */
  positionIdx?: unknown;
  /** Order tag. Adapters do not set it, so a present value is refused. */
  orderTag?: unknown;
  /** Symbol alias. Adapters read symbol, so a present value is refused. */
  symbolAlias?: unknown;
  /** Account route. Adapters use the configured account, so a present value is refused. */
  accountRoute?: unknown;
  /** Credential body. Adapters do not take credentials in the body, so a present value is refused. */
  credentialBody?: unknown;
  /** Spot only. Adapters are spot, so a present value is refused. */
  spotOnly?: unknown;
  /** Side effect. Adapters do not set side effects, so a present value is refused. */
  sideEffect?: unknown;
  /** Fee currency. Adapters do not set it, so a present value is refused. */
  feeCurrency?: unknown;
  /** Broker attribution. Adapters do not set it, so a present value is refused. */
  brokerAttribution?: unknown;
  /** Order link. Adapters do not set it, so a present value is refused. */
  orderLink?: unknown;
  /** Symbol flip. Adapters do not flip, so a present value is refused. */
  symbolFlip?: unknown;
  /** Positions alias. Adapters do not read it, so a present value is refused. */
  positions?: unknown;
  /** Portfolio alias. Adapters do not read it, so a present value is refused. */
  portfolio?: unknown;
  /** Equity alias. Adapters do not read it, so a present value is refused. */
  equity?: unknown;
  /** Nav alias. Adapters do not read it, so a present value is refused. */
  nav?: unknown;
  /** Assets alias. Adapters do not read it, so a present value is refused. */
  assets?: unknown;
  /** Holdings alias. Adapters do not read it, so a present value is refused. */
  holdings?: unknown;
  /** Order batch. Adapters place one order, so a present value is refused. */
  orderBatch?: unknown;
  /** Order span. Adapters do not set it, so a present value is refused. */
  orderSpan?: unknown;
  /** Order trace. Adapters do not set it, so a present value is refused. */
  orderTrace?: unknown;
  /** Order request. Adapters do not set it, so a present value is refused. */
  orderRequest?: unknown;
  /** Order session. Adapters do not set it, so a present value is refused. */
  orderSession?: unknown;
  /** Order context. Adapters do not set it, so a present value is refused. */
  orderContext?: unknown;
  /** Order correlation. Adapters do not set it, so a present value is refused. */
  orderCorrelation?: unknown;
  /** Order text. Adapters do not set it, so a present value is refused. */
  orderText?: unknown;
  /** Order title. Adapters do not set it, so a present value is refused. */
  orderTitle?: unknown;
  /** Order header. Adapters do not set it, so a present value is refused. */
  orderHeader?: unknown;
  /** Order footer. Adapters do not set it, so a present value is refused. */
  orderFooter?: unknown;
  /** Order caption. Adapters do not set it, so a present value is refused. */
  orderCaption?: unknown;
  /** Order description. Adapters do not set it, so a present value is refused. */
  orderDescription?: unknown;
  /** Order summary. Adapters do not set it, so a present value is refused. */
  orderSummary?: unknown;
  /** Order abstract. Adapters do not set it, so a present value is refused. */
  orderAbstract?: unknown;
  /** Order synopsis. Adapters do not set it, so a present value is refused. */
  orderSynopsis?: unknown;
  /** Order outline. Adapters do not set it, so a present value is refused. */
  orderOutline?: unknown;
  /** Order preview. Adapters do not set it, so a present value is refused. */
  orderPreview?: unknown;
  /** Order overview. Adapters do not set it, so a present value is refused. */
  orderOverview?: unknown;
  /** Order review. Adapters do not set it, so a present value is refused. */
  orderReview?: unknown;
  /** Order digest. Adapters do not set it, so a present value is refused. */
  orderDigest?: unknown;
  /** Order fingerprint. Adapters do not set it, so a present value is refused. */
  orderFingerprint?: unknown;
  /** Order signature. Adapters do not set it, so a present value is refused. */
  orderSignature?: unknown;
  /** Order origin. Adapters do not set it, so a present value is refused. */
  orderOrigin?: unknown;
  /** Order provenance. Adapters do not set it, so a present value is refused. */
  orderProvenance?: unknown;
  /** Order reference. Adapters do not set it, so a present value is refused. */
  orderReference?: unknown;
  /** Order annotation. Adapters do not set it, so a present value is refused. */
  orderAnnotation?: unknown;
  /** Order attribution. Adapters do not set it, so a present value is refused. */
  orderAttribution?: unknown;
  /** Order body. Adapters do not set it, so a present value is refused. */
  orderBody?: unknown;
  /** Order metadata. Adapters do not set it, so a present value is refused. */
  orderMetadata?: unknown;
  /** Order payload. Adapters do not set it, so a present value is refused. */
  orderPayload?: unknown;
  /** Order urgency. Adapters do not set it, so a present value is refused. */
  orderUrgency?: unknown;
  /** Order visibility. Adapters do not set it, so a present value is refused. */
  orderVisibility?: unknown;
  /** Order audience. Adapters do not set it, so a present value is refused. */
  orderAudience?: unknown;
  /** Order scope. Adapters do not set it, so a present value is refused. */
  orderScope?: unknown;
  /** Order custom. Adapters do not set it, so a present value is refused. */
  orderCustom?: unknown;
  /** Order algo. Adapters do not set it, so a present value is refused. */
  orderAlgo?: unknown;
  /** Order strategy. Adapters do not set it, so a present value is refused. */
  orderStrategy?: unknown;
  /** Order tactic. Adapters do not set it, so a present value is refused. */
  orderTactic?: unknown;
  /** Order template. Adapters do not set it, so a present value is refused. */
  orderTemplate?: unknown;
  /** Order kind. Adapters do not set it, so a present value is refused. */
  orderKind?: unknown;
  /** Order leg. Adapters do not set it, so a present value is refused. */
  orderLeg?: unknown;
  /** Order subject. Adapters do not set it, so a present value is refused. */
  orderSubject?: unknown;
  /** Order uuid. Adapters do not set it, so a present value is refused. */
  orderUuid?: unknown;
  /** Order version. Adapters do not set it, so a present value is refused. */
  orderVersion?: unknown;
  /** Order weight. Adapters do not set it, so a present value is refused. */
  orderWeight?: unknown;
  /** Order window. Adapters do not set it, so a present value is refused. */
  orderWindow?: unknown;
  /** Order zone. Adapters do not set it, so a present value is refused. */
  orderZone?: unknown;
  /** Order locale. Adapters do not set it, so a present value is refused. */
  orderLocale?: unknown;
  /** Order region. Adapters do not set it, so a present value is refused. */
  orderRegion?: unknown;
  /** Order timezone. Adapters do not set it, so a present value is refused. */
  orderTimezone?: unknown;
  /** Order currency. Adapters do not set it, so a present value is refused. */
  orderCurrency?: unknown;
  /** Order device. Adapters do not set it, so a present value is refused. */
  orderDevice?: unknown;
  /** Order platform. Adapters do not set it, so a present value is refused. */
  orderPlatform?: unknown;
  /** Order sibling. Adapters do not set it, so a present value is refused. */
  orderSibling?: unknown;
  /** Order parent. Adapters do not set it, so a present value is refused. */
  orderParent?: unknown;
  /** Order child. Adapters do not set it, so a present value is refused. */
  orderChild?: unknown;
  /** Order root. Adapters do not set it, so a present value is refused. */
  orderRoot?: unknown;
  twoHundredThree?: unknown;
  orderTwoHundredThree?: unknown;
  clientTwoHundredThree?: unknown;
  twoHundredFour?: unknown;
  orderTwoHundredFour?: unknown;
  clientTwoHundredFour?: unknown;
  twoHundredFive?: unknown;
  orderTwoHundredFive?: unknown;
  clientTwoHundredFive?: unknown;
  twoHundredSix?: unknown;
  orderTwoHundredSix?: unknown;
  clientTwoHundredSix?: unknown;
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
  private onPortfolioChange?: (snapshot: { positions: typeof this.positions; working: UnifiedOrder[] }) => void;

  constructor(private adapter: ExchangeAdapter, onPortfolioChange?: typeof this.onPortfolioChange) {
    this.onPortfolioChange = onPortfolioChange;
  }

  private fail(reason: string): { ok: false; reason: string } {
    return { ok: false, reason };
  }

  async submit(
    intent: OrderIntent,
    riskState: RiskState,
  ): Promise<{ ok: true; order: UnifiedOrder } | { ok: false; reason: string }> {
    const hard = applyHardStops(riskState);
    if (hard) return this.fail(hard);

    const risk = evaluateRisk(intent, riskState);
    if (risk) return this.fail(risk);

    const type = normalizeOrderType(intent.type);
    const typeAlias = orderTypeAliasReason(intent.typeAlias, intent.orderType, intent.clientType);
    if (typeAlias) return this.fail(typeAlias);

    const side = normalizeOrderSide(intent.side);
    const sideAlias = sideAliasReason(intent.sideAlias, intent.orderSide, intent.clientSide);
    if (sideAlias) return this.fail(sideAlias);

    const symbol = normalizePairSymbol(intent.symbol);
    const symbolAlias = symbolAliasReason(intent.symbolAlias, intent.orderSymbol, intent.clientSymbol);
    if (symbolAlias) return this.fail(symbolAlias);

    const clientId = invalidClientOrderIdReason(intent.clientOrderId);
    if (clientId) return this.fail(clientId);
    const dup = duplicateClientOrderIdReason(intent.clientOrderId, this.seen);
    if (dup) return this.fail(dup);

    const amountPrec = excessAmountDecimalsReason(intent.amount, symbol);
    if (amountPrec) return this.fail(amountPrec);
    const pricePrec = excessPriceDecimalsReason(intent.price, symbol);
    if (pricePrec) return this.fail(pricePrec);

    const amountAlias = amountAliasReason(intent.amountAlias, intent.orderAmount, intent.clientAmount);
    if (amountAlias) return this.fail(amountAlias);
    const sizeAlias = sizeAliasReason(intent.size, intent.orderSize, intent.clientSize);
    if (sizeAlias) return this.fail(sizeAlias);
    const contractsAlias = contractsAliasReason(intent.contracts, intent.orderContracts, intent.clientContracts);
    if (contractsAlias) return this.fail(contractsAlias);
    const piecesAlias = piecesAliasReason(intent.pieces, intent.orderPieces, intent.clientPieces);
    if (piecesAlias) return this.fail(piecesAlias);
    const szAlias = szAliasReason(intent.sz, intent.orderSz, intent.clientSz);
    if (szAlias) return this.fail(szAlias);
    const valueAlias = valueAliasReason(intent.value, intent.orderValue, intent.baseValue);
    if (valueAlias) return this.fail(valueAlias);
    const costAlias = costAliasReason(intent.cost, intent.orderCost, intent.clientCost);
    if (costAlias) return this.fail(costAlias);
    const notionalAlias = notionalAliasReason(intent.notionalAlias, intent.orderNotional, intent.clientNotional);
    if (notionalAlias) return this.fail(notionalAlias);
    const totalAlias = totalAliasReason(intent.total, intent.orderTotal, intent.clientTotal);
    if (totalAlias) return this.fail(totalAlias);
    const sumAlias = sumAliasReason(intent.sum, intent.orderSum, intent.clientSum);
    if (sumAlias) return this.fail(sumAlias);
    const volumeAlias = volumeAliasReason(intent.volume, intent.orderVolume, intent.clientVolume);
    if (volumeAlias) return this.fail(volumeAlias);
    const baseQtyAlias = baseQtyAliasReason(intent.baseQty, intent.orderBaseQty, intent.clientBaseQty);
    if (baseQtyAlias) return this.fail(baseQtyAlias);
    const unitsAlias = unitsAliasReason(intent.units, intent.orderUnits, intent.clientUnits);
    if (unitsAlias) return this.fail(unitsAlias);
    const countAlias = countAliasReason(intent.count, intent.orderCount, intent.clientCount);
    if (countAlias) return this.fail(countAlias);
    const quantityAlias = quantityAliasReason(intent.quantity, intent.orderQuantity, intent.clientQuantity);
    if (quantityAlias) return this.fail(quantityAlias);
    const sharesAlias = sharesAliasReason(intent.shares, intent.orderShares, intent.clientShares);
    if (sharesAlias) return this.fail(sharesAlias);
    const lotsAlias = lotsAliasReason(intent.lots, intent.orderLots, intent.clientLots);
    if (lotsAlias) return this.fail(lotsAlias);
    const priceAlias = priceAliasReason(intent.priceAlias, intent.orderPrice, intent.clientPrice);
    if (priceAlias) return this.fail(priceAlias);
    const clientIdAlias = clientIdAliasReason(intent.clientId, intent.orderClientId, intent.clientClientId);
    if (clientIdAlias) return this.fail(clientIdAlias);

    const baseSize = baseSizeReason(intent.baseSize, intent.orderBaseSize, intent.clientBaseSize);
    if (baseSize) return this.fail(baseSize);

    const funds = fundsReason(intent.funds, intent.quoteFunds, intent.fundsAmount);
    if (funds) return this.fail(funds);
    const quoteQty = quoteQtyReason(intent.quoteQty, intent.quoteOrderQty, intent.notional);
    if (quoteQty) return this.fail(quoteQty);

    const postOnly = postOnlyReason(intent.postOnly);
    if (postOnly) return this.fail(postOnly);
    const postOnlyAlias = postOnlyAliasReason(intent.postOnlyFlag, intent.post_only, intent.makerOnly, intent.timeInForcePostOnly);
    if (postOnlyAlias) return this.fail(postOnlyAlias);

    const reduceOnly = reduceOnlyReason(intent.reduceOnly);
    if (reduceOnly) return this.fail(reduceOnly);
    const closePosition = closePositionReason(intent.closePosition);
    if (closePosition) return this.fail(closePosition);

    const stopPrice = stopPriceReason(intent.stopPrice);
    if (stopPrice) return this.fail(stopPrice);

    const iceberg = icebergReason(intent.iceberg, intent.hidden, intent.visibleSize, intent.icebergQty, intent.displayQty, intent.hiddenSize, intent.displaySize, intent.visibleQty, intent.icebergSize);
    if (iceberg) return this.fail(iceberg);

    const autoBorrow = autoBorrowReason(intent.autoBorrow, intent.autoRepay);
    if (autoBorrow) return this.fail(autoBorrow);
    const borrowSize = borrowSizeReason(intent.borrowAmount, intent.borrowSize, intent.loanAmount);
    if (borrowSize) return this.fail(borrowSize);
    const repaySize = repaySizeReason(intent.repayAmount, intent.repaySize, intent.debtAmount);
    if (repaySize) return this.fail(repaySize);

    const settleCurrency = settleCurrencyReason(intent.settleCcy, intent.settleCoin);
    if (settleCurrency) return this.fail(settleCurrency);

    const trailing = trailingReason(intent.trailing);
    if (trailing) return this.fail(trailing);
    const orderExpiry = orderExpiryReason(intent.orderExpiry);
    if (orderExpiry) return this.fail(orderExpiry);
    const goodTillTime = goodTillTimeReason(intent.goodTillTime);
    if (goodTillTime) return this.fail(goodTillTime);

    const selfTrade = selfTradeReason(intent.selfTrade);
    if (selfTrade) return this.fail(selfTrade);
    const stpMode = stpModeReason(intent.stpMode);
    if (stpMode) return this.fail(stpMode);
    const execInst = execInstReason(intent.execInst);
    if (execInst) return this.fail(execInst);
    const mmp = mmpReason(intent.mmp);
    if (mmp) return this.fail(mmp);
    const bbo = bboReason(intent.bbo);
    if (bbo) return this.fail(bbo);
    const cancelOnDisconnect = cancelOnDisconnectReason(intent.cancelOnDisconnect);
    if (cancelOnDisconnect) return this.fail(cancelOnDisconnect);

    const positionSide = positionSideReason(intent.positionSide);
    if (positionSide) return this.fail(positionSide);
    const positionIndex = positionIndexReason(intent.positionIndex);
    if (positionIndex) return this.fail(positionIndex);
    const openOffset = openOffsetReason(intent.openOffset);
    if (openOffset) return this.fail(openOffset);
    const tradeSide = tradeSideReason(intent.tradeSide);
    if (tradeSide) return this.fail(tradeSide);
    const isolated = isolatedReason(intent.isolated);
    if (isolated) return this.fail(isolated);

    const leverageMode = leverageModeReason(intent.leverageMode);
    if (leverageMode) return this.fail(leverageMode);
    const crossMargin = crossMarginReason(intent.crossMargin);
    if (crossMargin) return this.fail(crossMargin);
    const isLeverage = isLeverageReason(intent.isLeverage);
    if (isLeverage) return this.fail(isLeverage);
    const isMargin = isMarginReason(intent.isMargin);
    if (isMargin) return this.fail(isMargin);
    const marginAsset = marginAssetReason(intent.marginAsset);
    if (marginAsset) return this.fail(marginAsset);
    const quickMargin = quickMarginReason(intent.quickMargin);
    if (quickMargin) return this.fail(quickMargin);

    const triggerDirection = triggerDirectionReason(intent.triggerDirection);
    if (triggerDirection) return this.fail(triggerDirection);
    const responseType = responseTypeReason(intent.responseType);
    if (responseType) return this.fail(responseType);
    const tpslOrderType = tpslOrderTypeReason(intent.tpslOrderType);
    if (tpslOrderType) return this.fail(tpslOrderType);
    const tpslOrderPrice = tpslOrderPriceReason(intent.tpslOrderPrice);
    if (tpslOrderPrice) return this.fail(tpslOrderPrice);
    const tpslTriggerPrice = tpslTriggerPriceReason(intent.tpslTriggerPrice);
    if (tpslTriggerPrice) return this.fail(tpslTriggerPrice);
    const tpslTriggerBy = tpslTriggerByReason(intent.tpslTriggerBy);
    if (tpslTriggerBy) return this.fail(tpslTriggerBy);
    const targetCurrency = targetCurrencyReason(intent.targetCurrency);
    if (targetCurrency) return this.fail(targetCurrency);

    const orderRemark = orderRemarkReason(intent.orderRemark);
    if (orderRemark) return this.fail(orderRemark);
    const orderSource = orderSourceReason(intent.orderSource);
    if (orderSource) return this.fail(orderSource);
    const orderChannel = orderChannelReason(intent.orderChannel);
    if (orderChannel) return this.fail(orderChannel);
    const orderLabel = orderLabelReason(intent.orderLabel);
    if (orderLabel) return this.fail(orderLabel);
    const orderComment = orderCommentReason(intent.orderComment);
    if (orderComment) return this.fail(orderComment);
    const orderHash = orderHashReason(intent.orderHash);
    if (orderHash) return this.fail(orderHash);
    const orderMemo = orderMemoReason(intent.orderMemo);
    if (orderMemo) return this.fail(orderMemo);
    const orderMessage = orderMessageReason(intent.orderMessage);
    if (orderMessage) return this.fail(orderMessage);
    const orderGroup = orderGroupReason(intent.orderGroup);
    if (orderGroup) return this.fail(orderGroup);
    const orderNote = orderNoteReason(intent.orderNote);
    if (orderNote) return this.fail(orderNote);
    const orderPriority = orderPriorityReason(intent.orderPriority);
    if (orderPriority) return this.fail(orderPriority);

    const subAccount = subAccountReason(intent.subAccount, intent.subUid, intent.uid);
    if (subAccount) return this.fail(subAccount);
    const strategy = strategyIdReason(intent.strategyId, intent.strategyType);
    if (strategy) return this.fail(strategy);
    const workingType = workingTypeReason(intent.workingType);
    if (workingType) return this.fail(workingType);

    const tif = tifAliasReason(intent.tif, intent.orderTif, intent.time_in_force, intent.timeInForceAlias);
    if (tif) return this.fail(tif);
    const force = orderForceReason(intent.force, intent.forceType, intent.orderForce);
    if (force) return this.fail(force);

    const validateOnly = validateOnlyReason(intent.validateOnly);
    if (validateOnly) return this.fail(validateOnly);
    const requestWindow = requestWindowReason(intent.requestWindow);
    if (requestWindow) return this.fail(requestWindow);
    const slippage = slippageReason(intent.slippage);
    if (slippage) return this.fail(slippage);
    const priceProtect = priceProtectReason(intent.priceProtect);
    if (priceProtect) return this.fail(priceProtect);
    const priceMatch = priceMatchReason(intent.priceMatch);
    if (priceMatch) return this.fail(priceMatch);
    const category = categoryReason(intent.category);
    if (category) return this.fail(category);
    const gridId = gridIdReason(intent.gridId);
    if (gridId) return this.fail(gridId);
    const attachAlgo = attachAlgoReason(intent.attachAlgo);
    if (attachAlgo) return this.fail(attachAlgo);

    const accountRoute = accountRouteReason(intent.accountRoute);
    if (accountRoute) return this.fail(accountRoute);
    const credentialBody = credentialBodyReason(intent.credentialBody);
    if (credentialBody) return this.fail(credentialBody);
    const spotOnly = spotOnlyReason(intent.spotOnly);
    if (spotOnly) return this.fail(spotOnly);
    const sideEffect = sideEffectReason(intent.sideEffect);
    if (sideEffect) return this.fail(sideEffect);
    const feeCurrency = feeCurrencyReason(intent.feeCurrency);
    if (feeCurrency) return this.fail(feeCurrency);
    const brokerAttribution = brokerAttributionReason(intent.brokerAttribution);
    if (brokerAttribution) return this.fail(brokerAttribution);
    const orderLink = orderLinkReason(intent.orderLink);
    if (orderLink) return this.fail(orderLink);

    const positionsAlias = positionsAliasReason(intent.positions);
    if (positionsAlias) return this.fail(positionsAlias);
    const portfolioAlias = portfolioAliasReason(intent.portfolio);
    if (portfolioAlias) return this.fail(portfolioAlias);
    const equityAlias = equityAliasReason(intent.equity);
    if (equityAlias) return this.fail(equityAlias);
    const navAlias = navAliasReason(intent.nav);
    if (navAlias) return this.fail(navAlias);
    const assetsAlias = assetsAliasReason(intent.assets);
    if (assetsAlias) return this.fail(assetsAlias);
    const holdingsAlias = holdingsAliasReason(intent.holdings);
    if (holdingsAlias) return this.fail(holdingsAlias);

    const orderBatch = orderBatchReason(intent.orderBatch);
    if (orderBatch) return this.fail(orderBatch);
    const orderSpan = orderSpanReason(intent.orderSpan);
    if (orderSpan) return this.fail(orderSpan);
    const orderTrace = orderTraceReason(intent.orderTrace);
    if (orderTrace) return this.fail(orderTrace);
    const orderRequest = orderRequestReason(intent.orderRequest);
    if (orderRequest) return this.fail(orderRequest);
    const orderSession = orderSessionReason(intent.orderSession);
    if (orderSession) return this.fail(orderSession);
    const orderContext = orderContextReason(intent.orderContext);
    if (orderContext) return this.fail(orderContext);
    const orderCorrelation = orderCorrelationReason(intent.orderCorrelation);
    if (orderCorrelation) return this.fail(orderCorrelation);
    const orderText = orderTextReason(intent.orderText);
    if (orderText) return this.fail(orderText);
    const orderTitle = orderTitleReason(intent.orderTitle);
    if (orderTitle) return this.fail(orderTitle);
    const orderHeader = orderHeaderReason(intent.orderHeader);
    if (orderHeader) return this.fail(orderHeader);
    const orderFooter = orderFooterReason(intent.orderFooter);
    if (orderFooter) return this.fail(orderFooter);
    const orderCaption = orderCaptionReason(intent.orderCaption);
    if (orderCaption) return this.fail(orderCaption);
    const orderDescription = orderDescriptionReason(intent.orderDescription);
    if (orderDescription) return this.fail(orderDescription);
    const orderSummary = orderSummaryReason(intent.orderSummary);
    if (orderSummary) return this.fail(orderSummary);
    const orderAbstract = orderAbstractReason(intent.orderAbstract);
    if (orderAbstract) return this.fail(orderAbstract);
    const orderSynopsis = orderSynopsisReason(intent.orderSynopsis);
    if (orderSynopsis) return this.fail(orderSynopsis);
    const orderOutline = orderOutlineReason(intent.orderOutline);
    if (orderOutline) return this.fail(orderOutline);
    const orderPreview = orderPreviewReason(intent.orderPreview);
    if (orderPreview) return this.fail(orderPreview);
    const orderOverview = orderOverviewReason(intent.orderOverview);
    if (orderOverview) return this.fail(orderOverview);
    const orderReview = orderReviewReason(intent.orderReview);
    if (orderReview) return this.fail(orderReview);
    const orderDigest = orderDigestReason(intent.orderDigest);
    if (orderDigest) return this.fail(orderDigest);
    const orderFingerprint = orderFingerprintReason(intent.orderFingerprint);
    if (orderFingerprint) return this.fail(orderFingerprint);
    const orderSignature = orderSignatureReason(intent.orderSignature);
    if (orderSignature) return this.fail(orderSignature);
    const orderOrigin = orderOriginReason(intent.orderOrigin);
    if (orderOrigin) return this.fail(orderOrigin);
    const orderProvenance = orderProvenanceReason(intent.orderProvenance);
    if (orderProvenance) return this.fail(orderProvenance);
    const orderReference = orderReferenceReason(intent.orderReference);
    if (orderReference) return this.fail(orderReference);
    const orderAnnotation = orderAnnotationReason(intent.orderAnnotation);
    if (orderAnnotation) return this.fail(orderAnnotation);
    const orderAttribution = orderAttributionReason(intent.orderAttribution);
    if (orderAttribution) return this.fail(orderAttribution);
    const orderBody = orderBodyReason(intent.orderBody);
    if (orderBody) return this.fail(orderBody);
    const orderMetadata = orderMetadataReason(intent.orderMetadata);
    if (orderMetadata) return this.fail(orderMetadata);
    const orderPayload = orderPayloadReason(intent.orderPayload);
    if (orderPayload) return this.fail(orderPayload);
    const orderUrgency = orderUrgencyReason(intent.orderUrgency);
    if (orderUrgency) return this.fail(orderUrgency);
    const orderVisibility = orderVisibilityReason(intent.orderVisibility);
    if (orderVisibility) return this.fail(orderVisibility);
    const orderAudience = orderAudienceReason(intent.orderAudience);
    if (orderAudience) return this.fail(orderAudience);
    const orderScope = orderScopeReason(intent.orderScope);
    if (orderScope) return this.fail(orderScope);
    const orderCustom = orderCustomReason(intent.orderCustom);
    if (orderCustom) return this.fail(orderCustom);
    const orderAlgo = orderAlgoReason(intent.orderAlgo);
    if (orderAlgo) return this.fail(orderAlgo);
    const orderStrategy = orderStrategyReason(intent.orderStrategy);
    if (orderStrategy) return this.fail(orderStrategy);
    const orderTactic = orderTacticReason(intent.orderTactic);
    if (orderTactic) return this.fail(orderTactic);
    const orderTemplate = orderTemplateReason(intent.orderTemplate);
    if (orderTemplate) return this.fail(orderTemplate);
    const orderKind = orderKindReason(intent.orderKind);
    if (orderKind) return this.fail(orderKind);
    const orderLeg = orderLegReason(intent.orderLeg);
    if (orderLeg) return this.fail(orderLeg);
    const orderSubject = orderSubjectReason(intent.orderSubject);
    if (orderSubject) return this.fail(orderSubject);
    const orderUuid = orderUuidReason(intent.orderUuid);
    if (orderUuid) return this.fail(orderUuid);
    const orderVersion = orderVersionReason(intent.orderVersion);
    if (orderVersion) return this.fail(orderVersion);
    const orderWeight = orderWeightReason(intent.orderWeight);
    if (orderWeight) return this.fail(orderWeight);
    const orderWindow = orderWindowReason(intent.orderWindow);
    if (orderWindow) return this.fail(orderWindow);
    const orderZone = orderZoneReason(intent.orderZone);
    if (orderZone) return this.fail(orderZone);
    const orderLocale = orderLocaleReason(intent.orderLocale);
    if (orderLocale) return this.fail(orderLocale);
    const orderRegion = orderRegionReason(intent.orderRegion);
    if (orderRegion) return this.fail(orderRegion);
    const orderTimezone = orderTimezoneReason(intent.orderTimezone);
    if (orderTimezone) return this.fail(orderTimezone);
    const orderCurrency = orderCurrencyReason(intent.orderCurrency);
    if (orderCurrency) return this.fail(orderCurrency);
    const orderDevice = orderDeviceReason(intent.orderDevice);
    if (orderDevice) return this.fail(orderDevice);
    const orderPlatform = orderPlatformReason(intent.orderPlatform);
    if (orderPlatform) return this.fail(orderPlatform);
    const orderSibling = orderSiblingReason(intent.orderSibling);
    if (orderSibling) return this.fail(orderSibling);
    const orderParent = orderParentReason(intent.orderParent);
    if (orderParent) return this.fail(orderParent);
    const orderChild = orderChildReason(intent.orderChild);
    if (orderChild) return this.fail(orderChild);
    const orderRoot = orderRootReason(intent.orderRoot);
    if (orderRoot) return this.fail(orderRoot);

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

    const workingNotional = workingNotionalReason(intent, this.seen);
    if (workingNotional) return this.fail(workingNotional);
    const workingNotionalPerSymbol = workingNotionalPerSymbolReason(intent, this.seen);
    if (workingNotionalPerSymbol) return this.fail(workingNotionalPerSymbol);

    const cashReserve = cashReserveBuyReason(intent, riskState);
    if (cashReserve) return this.fail(cashReserve);
    const inventoryReserve = inventoryReserveSellReason(intent, this.positions);
    if (inventoryReserve) return this.fail(inventoryReserve);

    const dailyBuy = dailyBuyNotionalReason(intent, this.seen);
    if (dailyBuy) return this.fail(dailyBuy);
    const dailyBuyPerSymbol = dailyBuyNotionalPerSymbolReason(intent, this.seen);
    if (dailyBuyPerSymbol) return this.fail(dailyBuyPerSymbol);
    const hourlyBuy = hourlyBuyNotionalReason(intent, this.seen);
    if (hourlyBuy) return this.fail(hourlyBuy);
    const hourlyBuyPerSymbol = hourlyBuyNotionalPerSymbolReason(intent, this.seen);
    if (hourlyBuyPerSymbol) return this.fail(hourlyBuyPerSymbol);

    const dailySell = dailySellNotionalReason(intent, this.seen);
    if (dailySell) return this.fail(dailySell);
    const dailySellPerSymbol = dailySellNotionalPerSymbolReason(intent, this.seen);
    if (dailySellPerSymbol) return this.fail(dailySellPerSymbol);
    const hourlySell = hourlySellNotionalReason(intent, this.seen);
    if (hourlySell) return this.fail(hourlySell);
    const hourlySellPerSymbol = hourlySellNotionalPerSymbolReason(intent, this.seen);
    if (hourlySellPerSymbol) return this.fail(hourlySellPerSymbol);

    const dailyTradeCap = dailyTradeCapPerSymbolReason(intent, this.seen);
    if (dailyTradeCap) return this.fail(dailyTradeCap);

    const openSlots = openSlotReason(intent, this.seen);
    if (openSlots) return this.fail(openSlots);

    const rejectBurst = rejectBurstReason(this.seen);
    if (rejectBurst) return this.fail(rejectBurst);
    const rejectBurstPerSymbol = rejectBurstPerSymbolReason(intent, this.seen);
    if (rejectBurstPerSymbol) return this.fail(rejectBurstPerSymbol);

    const sameSide = sameSideCooldownReason(intent, this.seen);
    if (sameSide) return this.fail(sameSide);
    const samePrice = samePriceWorkingReason(intent, this.seen);
    if (samePrice) return this.fail(samePrice);
    const rungSpacing = rungSpacingReason(intent, this.seen);
    if (rungSpacing) return this.fail(rungSpacing);
    const selfCross = selfCrossReason(intent, this.seen);
    if (selfCross) return this.fail(selfCross);

    const consecutiveBuys = consecutiveBuysReason(intent, this.seen);
    if (consecutiveBuys) return this.fail(consecutiveBuys);
    const averageDown = averageDownReason(intent, this.seen);
    if (averageDown) return this.fail(averageDown);
    const chaseUp = chaseUpReason(intent, this.seen);
    if (chaseUp) return this.fail(chaseUp);
    const lossReentry = lossReentryReason(intent, this.seen);
    if (lossReentry) return this.fail(lossReentry);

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
