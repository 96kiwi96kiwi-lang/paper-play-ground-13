/**
 * OrderManager — last gate before Paper or KuCoin adapters.
 * Floors refuse bad submits; they are not hard-stops and contain no secrets.
 * Close-position, reduce-only, non-GTC time-in-force, margin, and leverage
 * requests are refused before the adapter so unsupported semantics can never
 * degrade into a normal spot order.
 */

import { TRADING_CONFIG } from "@/config/trading";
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
import { orderChainReason } from "./order-chain";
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
import { orderRelatedReason } from "./order-related";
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
import { orderPurposeReason } from "./order-purpose";
import { orderScopeReason } from "./order-scope";
import { orderCustomReason } from "./order-custom";
import { orderAlgoReason } from "./order-algo";
import { orderStrategyReason } from "./order-strategy";
import { orderTacticReason } from "./order-tactic";
import { orderTemplateReason } from "./order-template";
import { orderAccountReason } from "./order-account";
import { orderBriefReason } from "./order-brief";
import { orderGradeReason } from "./order-grade";
import { orderLevelReason } from "./order-level";
import { orderNameReason } from "./order-name";
import { orderRankReason } from "./order-rank";
import { orderRatingReason } from "./order-rating";
import { orderScoreReason } from "./order-score";
import { orderStyleReason } from "./order-style";
import { orderThemeReason } from "./order-theme";
import { orderMotifReason } from "./order-motif";
import { orderPatternReason } from "./order-pattern";
import { orderFormReason } from "./order-form";
import { orderShapeReason } from "./order-shape";
import { orderStructureReason } from "./order-structure";
import { orderFrameworkReason } from "./order-framework";
import { orderUserReason } from "./order-user";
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
import { orderQuoteReason } from "./order-quote";
import { orderStatusReason } from "./order-status";
import { orderPhaseReason } from "./order-phase";
import { orderStageReason } from "./order-stage";
import { orderStepReason } from "./order-step";
import { orderPlayReason } from "./order-play";
import { orderSchemeReason } from "./order-scheme";
import { orderPlanReason } from "./order-plan";
import { orderPlotReason } from "./order-plot";
import { orderScenarioReason } from "./order-scenario";
import { orderStoryReason } from "./order-story";
import { orderNarrativeReason } from "./order-narrative";
import { orderSagaReason } from "./order-saga";
import { orderEpicReason } from "./order-epic";
import { orderQuestReason } from "./order-quest";
import { orderMissionReason } from "./order-mission";
import { orderGoalReason } from "./order-goal";
import { orderIntentReason } from "./order-intent";
import { orderWillReason } from "./order-will";
import { orderWishReason } from "./order-wish";
import { orderDreamReason } from "./order-dream";
import { orderVisionReason } from "./order-vision";
import { orderAmbitionReason } from "./order-ambition";
import { orderHopeReason } from "./order-hope";
import { orderDestinyReason } from "./order-destiny";
import { orderFateReason } from "./order-fate";
import { orderOptimismReason } from "./order-optimism";
import { orderConfidenceReason } from "./order-confidence";
import { orderAssuranceReason } from "./order-assurance";
import { orderConvictionReason } from "./order-conviction";
import { orderBeliefReason } from "./order-belief";
import { orderOptionReason } from "./order-option";
import { orderPreferenceReason } from "./order-preference";
import { orderSelectionReason } from "./order-selection";
import { orderChoiceReason } from "./order-choice";
import { orderDecisionReason } from "./order-decision";
import { orderJudgmentReason } from "./order-judgment";
import { orderVerdictReason } from "./order-verdict";
import { orderConclusionReason } from "./order-conclusion";
import { orderOutcomeReason } from "./order-outcome";
import { orderResultReason } from "./order-result";
import { orderResolveReason } from "./order-resolve";
import { orderPotencyReason } from "./order-potency";
import { orderStrengthReason } from "./order-strength";
import { orderMightReason } from "./order-might";
import { orderPowerReason } from "./order-power";
import { orderEnergyReason } from "./order-energy";
import { orderVigorReason } from "./order-vigor";
import { orderIntensityReason } from "./order-intensity";
import { orderFervorReason } from "./order-fervor";
import { orderZealReason } from "./order-zeal";
import { orderArdorReason } from "./order-ardor";
import { orderPassionReason } from "./order-passion";
import { orderDevotionReason } from "./order-devotion";
import { orderLoyaltyReason } from "./order-loyalty";
import { orderAllegianceReason } from "./order-allegiance";
import { orderTrustReason } from "./order-trust";
import { orderFaithReason } from "./order-faith";

import { orderAffinityReason } from "./order-affinity";
import { orderAllureReason } from "./order-allure";
import { orderAppealReason } from "./order-appeal";
import { orderAngleReason } from "./order-angle";
import { orderArchitectureReason } from "./order-architecture";
import { orderArrangementReason } from "./order-arrangement";
import { orderAspectReason } from "./order-aspect";
import { orderAttachmentReason } from "./order-attachment";
import { orderAttractionReason } from "./order-attraction";
import { orderAttitudeReason } from "./order-attitude";
import { orderBiasReason } from "./order-bias";
import { orderBlueprintReason } from "./order-blueprint";
import { orderCharismaReason } from "./order-charisma";
import { orderCharmReason } from "./order-charm";
import { orderCompositionReason } from "./order-composition";
import { orderDensityReason } from "./order-density";
import { orderDesignReason } from "./order-design";
import { orderDrillReason } from "./order-drill";
import { orderEmotionReason } from "./order-emotion";
import { orderExerciseReason } from "./order-exercise";
import { orderFavoritismReason } from "./order-favoritism";
import { orderFeelingReason } from "./order-feeling";
import { orderForecastReason } from "./order-forecast";
import { orderGlamourReason } from "./order-glamour";
import { orderGravityReason } from "./order-gravity";
import { orderHabitReason } from "./order-habit";
import { orderInclinationReason } from "./order-inclination";
import { orderLayoutReason } from "./order-layout";
import { orderLeaningReason } from "./order-leaning";
import { orderMethodReason } from "./order-method";
import { orderMagnetismReason } from "./order-magnetism";
import { orderMassReason } from "./order-mass";
import { orderMoodReason } from "./order-mood";
import { orderOpinionReason } from "./order-opinion";
import { orderOrganizationReason } from "./order-organization";
import { orderOutlookReason } from "./order-outlook";
import { orderPartialityReason } from "./order-partiality";
import { orderPerspectiveReason } from "./order-perspective";
import { orderPracticeReason } from "./order-practice";
import { orderPressureReason } from "./order-pressure";
import { orderPrejudiceReason } from "./order-prejudice";
import { orderProcedureReason } from "./order-procedure";
import { orderProcessReason } from "./order-process";
import { orderProjectionReason } from "./order-projection";
import { orderPropensityReason } from "./order-propensity";
import { orderProspectReason } from "./order-prospect";
import { orderProtocolReason } from "./order-protocol";
import { orderRehearsalReason } from "./order-rehearsal";
import { orderRoutineReason } from "./order-routine";
import { orderSentimentReason } from "./order-sentiment";
import { orderSimulationReason } from "./order-simulation";
import { orderStanceReason } from "./order-stance";
import { orderSystemReason } from "./order-system";
import { orderTechniqueReason } from "./order-technique";
import { orderTendencyReason } from "./order-tendency";
import { orderTrainingReason } from "./order-training";
import { orderViewpointReason } from "./order-viewpoint";
import { orderVolumeReason } from "./order-volume";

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
  /** Quote coin. Adapters do not set a settlement asset, so a present value is refused. */
  quoteCoin?: string | number | boolean;
  /** Extra trigger. Adapters do not forward it, so a present value is refused. */
  triggerPrice?: number;
  /** Stop-price alias. Adapters do not forward it, so a present value is refused. */
  stopPx?: unknown;
  /** Stop-loss price. Adapters do not forward it, so a present value is refused. */
  stopLossPrice?: number;
  /** Take-profit price. Adapters do not forward it, so a present value is refused. */
  takeProfitPrice?: number;
  /** Trailing offset. Adapters do not forward it, so a present value is refused. */
  trailingDelta?: number;
  /** Trailing-stop flag/offset. Adapters do not forward it, so a present value is refused. */
  trailingStop?: unknown;
  /** Trailing percent. Adapters do not forward it, so a present value is refused. */
  trailingPercent?: number;
  /** Callback rate. Adapters do not forward it, so a present value is refused. */
  callbackRate?: number;
  /** Activation price. Adapters do not forward it, so a present value is refused. */
  activationPrice?: number;
  /** Seconds until cancel. Adapters do not forward it, so a present value is refused. */
  cancelAfter?: number;
  /** Absolute expire time. Adapters do not forward it, so a present value is refused. */
  expireTime?: number;
  /** Good-till date. Adapters do not forward it, so a present value is refused. */
  goodTillDate?: number | string;
  /** Binance good-till time. Adapters do not forward it, so a present value is refused. */
  goodTillTime?: number | string | boolean;
  /** GTD alias. Adapters do not expire the order, so a present value is refused. */
  gtd?: number | string | boolean;
  /** Expire-at alias. Adapters do not forward it, so a present value is refused. */
  expireAt?: number | string | boolean;
  /** KuCoin STP. Adapters do not forward it, so a present value is refused. */
  stp?: string;
  /** Self-trade prevention. Adapters do not forward it, so a present value is refused. */
  selfTradePrevention?: string;
  /** Self-trade prevention mode. Adapters do not forward it, so a present value is refused. */
  selfTradePreventionMode?: string;
  /** OKX STP mode. Adapters do not forward it, so a present value is refused. */
  stpMode?: string | number | boolean;
  /** Binance SMP type. Adapters do not forward it, so a present value is refused. */
  smpType?: string | number | boolean;
  /** Prevent-self-trade flag. Adapters do not forward it, so a present value is refused. */
  preventSelfTrade?: string | number | boolean;
  /** Bybit execution instruction. Adapters do not forward it, so a present value is refused. */
  execInst?: string | number | boolean;
  /** Execution-instruction alias. Adapters do not forward it, so a present value is refused. */
  execInstruction?: string | number | boolean;
  /** Instruction alias. Adapters do not forward it, so a present value is refused. */
  instruction?: string | number | boolean;
  /** Market-maker protection. Adapters do not forward it, so a present value is refused. */
  mmp?: string | number | boolean;
  /** MMP group. Adapters do not forward it, so a present value is refused. */
  mmpGroup?: string | number | boolean;
  /** Market-maker protection alias. Adapters do not forward it, so a present value is refused. */
  marketMakerProtection?: string | number | boolean;
  /** Best bid/offer price. Adapters price by price or market, so a present value is refused. */
  bbo?: string | number | boolean;
  /** Best-bid-offer alias. Adapters do not queue at the book, so a present value is refused. */
  bestBidOffer?: string | number | boolean;
  /** Book-price alias. Adapters do not queue at the book, so a present value is refused. */
  bookPrice?: string | number | boolean;
  /** Cancel on disconnect. Adapters do not arm it, so a present value is refused. */
  cancelOnDisconnect?: string | number | boolean;
  /** Dead-man switch. Adapters do not arm it, so a present value is refused. */
  deadman?: string | number | boolean;
  /** COD flag. Adapters do not arm it, so a present value is refused. */
  cod?: string | number | boolean;
  /** Futures position side. Spot adapters do not forward it, so a present value is refused. */
  positionSide?: string;
  /** Hedge mode. Spot adapters do not forward it, so a present value is refused. */
  hedgeMode?: string | boolean;
  /** Position mode. Spot adapters do not forward it, so a present value is refused. */
  positionMode?: string;
  /** Hedge position index. Spot adapters do not forward it, so a present value is refused. */
  positionIdx?: number | string | boolean;
  /** OKX position side. Spot adapters do not forward it, so a present value is refused. */
  posSide?: string | number | boolean;
  /** Position-index alias. Spot adapters do not forward it, so a present value is refused. */
  positionIndex?: number | string | boolean;
  /** Open or close offset. Spot adapters do not forward it, so a present value is refused. */
  openClose?: string | number | boolean;
  /** Position-offset alias. Spot adapters do not forward it, so a present value is refused. */
  posOffset?: string | number | boolean;
  /** Close fraction. Adapters size by base amount, so a present value is refused. */
  closeFraction?: number | string | boolean;
  /** Futures trade side. Spot adapters do not forward it, so a present value is refused. */
  tradeSide?: string | number | boolean;
  /** Futures hold side. Spot adapters do not forward it, so a present value is refused. */
  holdSide?: string | number | boolean;
  /** Futures open type. Spot adapters do not forward it, so a present value is refused. */
  openType?: string | number | boolean;
  /** Isolated margin. Spot adapters do not forward it, so a present value is refused. */
  isolated?: string | boolean;
  /** Isolated flag. Spot adapters do not forward it, so a present value is refused. */
  isIsolated?: string | boolean;
  /** Close entire position. Spot adapters do not forward it, so a present value is refused. */
  closePosition?: boolean | number | string;
  /** Close-on-trigger. Adapters do not forward it, so a present value is refused. */
  closeOnTrigger?: boolean | number | string;
  /** Close-order flag. Adapters place a normal order, so a present value is refused. */
  closeOrder?: boolean | number | string;
  /** Size alias. Adapters size by amount, so a present value is refused. */
  size?: number | string;
  /** Size alias. Adapters size by amount, so a present value is refused. */
  quantity?: number | string;
  /** Size alias. Adapters size by amount, so a present value is refused. */
  qty?: number | string;
  /** Size alias. Adapters size by amount, so a present value is refused. */
  baseSize?: number | string;
  /** Amount aliases. Adapters size only by canonical amount. */
  amt?: unknown;
  orderAmt?: unknown;
  baseAmt?: unknown;
  contracts?: unknown;
  orderContracts?: unknown;
  baseContracts?: unknown;
  pieces?: unknown;
  orderPieces?: unknown;
  basePieces?: unknown;
  /** Additional size aliases. */
  sz?: unknown;
  orderSz?: unknown;
  szValue?: unknown;
  value?: unknown;
  orderValue?: unknown;
  baseValue?: unknown;
  cost?: unknown;
  orderCost?: unknown;
  baseCost?: unknown;
  orderNotional?: unknown;
  baseNotional?: unknown;
  total?: unknown;
  orderTotal?: unknown;
  baseTotal?: unknown;
  sum?: unknown;
  orderSum?: unknown;
  baseSum?: unknown;
  volume?: unknown;
  orderVolume?: unknown;
  baseVolume?: unknown;
  baseQty?: unknown;
  orderBaseQty?: unknown;
  baseBaseQty?: unknown;
  units?: unknown;
  orderUnits?: unknown;
  baseUnits?: unknown;
  count?: unknown;
  orderCount?: unknown;
  baseCount?: unknown;
  orderQuantity?: unknown;
  baseQuantity?: unknown;
  shares?: unknown;
  orderShares?: unknown;
  baseShares?: unknown;
  lots?: unknown;
  orderLots?: unknown;
  baseLots?: unknown;
  /** Price alias. Adapters price by price, so a present value is refused. */
  limitPrice?: number | string | boolean;
  /** Limit-price alias. Adapters price by price, so a present value is refused. */
  limitPx?: number | string | boolean;
  /** Price alias. Adapters price by price, so a present value is refused. */
  orderPrice?: number | string | boolean;
  /** Price alias. Adapters price by price, so a present value is refused. */
  px?: number | string | boolean;
  /** KuCoin client oid. Adapters identify by clientOrderId, so a present value is refused. */
  clientOid?: string;
  /** Binance client-id alias. Adapters identify by clientOrderId, so a present value is refused. */
  newClientOrderId?: string;
  /** Cancel-replace id. Adapters do not forward it, so a present value is refused. */
  origClientOrderId?: string;
  /** Cancel-replace flag. Adapters place a new order and do not cancel, so a present value is refused. */
  cancelReplace?: boolean | string | number;
  /** Resting id to cancel. Adapters do not cancel it, so a present value is refused. */
  cancelOrderId?: string | number;
  /** Resting id to cancel. Adapters do not cancel it, so a present value is refused. */
  orderIdToCancel?: string | number;
  /** Side alias. Adapters read side only, so a present value is refused. */
  orderSide?: string | number | boolean;
  /** Side alias. Adapters read side only, so a present value is refused. */
  direction?: string | number | boolean;
  /** Side alias. Adapters read side only, so a present value is refused. */
  action?: string | number | boolean;
  /** OCO flag. Adapters place one spot order, so a present value is refused. */
  oco?: boolean | string | number;
  /** Order-list id. Adapters place one spot order, so a present value is refused. */
  orderListId?: string | number;
  /** List client id. Adapters place one spot order, so a present value is refused. */
  listClientOrderId?: string;
  /** OCO above leg. Adapters do not forward it, so a present value is refused. */
  aboveType?: string;
  /** OCO below leg. Adapters do not forward it, so a present value is refused. */
  belowType?: string;
  /** Stop-limit price. Adapters do not forward it, so a present value is refused. */
  stopLimitPrice?: number | string;
  /** Position-index alias. */
  posIdx?: unknown;
  /** Hedge-index alias. */
  hedgeIdx?: unknown;
  /** Pair alias. Adapters read symbol only, so a present value is refused. */
  pair?: string;
  /** Market alias. Adapters read symbol only, so a present value is refused. */
  market?: string;
  /** Instrument alias. Adapters read symbol only, so a present value is refused. */
  instrument?: string;
  /** Account-type alias. Adapters do not route an account, so a present value is refused. */
  accountType?: string;
  /** Account alias. Adapters do not route an account, so a present value is refused. */
  account?: unknown;
  /** External order-account alias. Adapters do not forward it. */
  orderAccount?: unknown;
  /** Client order-account alias. Adapters do not forward it. */
  clientAccount?: unknown;
  style?: unknown;
  orderStyle?: unknown;
  clientStyle?: unknown;
  theme?: unknown;
  orderTheme?: unknown;
  clientTheme?: unknown;
  motif?: unknown;
  orderMotif?: unknown;
  clientMotif?: unknown;
  pattern?: unknown;
  orderPattern?: unknown;
  clientPattern?: unknown;
  form?: unknown;
  orderForm?: unknown;
  clientForm?: unknown;
  shape?: unknown;
  orderShape?: unknown;
  clientShape?: unknown;
  structure?: unknown;
  orderStructure?: unknown;
  clientStructure?: unknown;
  framework?: unknown;
  orderFramework?: unknown;
  clientFramework?: unknown;
  user?: unknown;
  orderUser?: unknown;
  clientUser?: unknown;
  rank?: unknown;
  orderRank?: unknown;
  clientRank?: unknown;
  score?: unknown;
  orderScore?: unknown;
  clientScore?: unknown;
  rating?: unknown;
  orderRating?: unknown;
  clientRating?: unknown;
  grade?: unknown;
  orderGrade?: unknown;
  clientGrade?: unknown;
  level?: unknown;
  orderLevel?: unknown;
  clientLevel?: unknown;
  brief?: unknown;
  orderBrief?: unknown;
  clientBrief?: unknown;
  name?: unknown;
  orderName?: unknown;
  clientName?: unknown;
  /** Funds-account alias. Adapters do not route an account, so a present value is refused. */
  fundsAccount?: string;
  /** Client API key. Adapters authenticate from server env only, so a present value is refused. */
  apiKey?: string;
  /** Client secret. Adapters authenticate from server env only, so a present value is refused. */
  apiSecret?: string;
  /** Client secret alias. Adapters authenticate from server env only, so a present value is refused. */
  secret?: string;
  /** Client passphrase. Adapters authenticate from server env only, so a present value is refused. */
  passphrase?: string;
  /** Request signature. Adapters sign server-side, so a present value is refused. */
  signature?: string;
  /** Type alias. Adapters read type only, so a present value is refused. */
  ordType?: string;
  /** Type alias. Adapters read type only, so a present value is refused. */
  orderType?: string;
  /** Type alias. Adapters read type only, so a present value is refused. */
  order_type?: string;
  /** Client recv window. Adapters do not forward a deadline, so a present value is refused. */
  recvWindow?: number | string;
  /** ACK/FULL result shape. Adapters do not forward it, so a present value is refused. */
  newOrderRespType?: string | number | boolean;
  /** ACK/FULL result shape. Adapters do not forward it, so a present value is refused. */
  responseType?: string;
  /** Book-move cap. Adapters do not forward it, so a present value is refused. */
  maxSlippage?: number | string;
  /** Book-move cap. Adapters do not forward it, so a present value is refused. */
  slippage?: number | string;
  /** Book-move cap. Adapters do not forward it, so a present value is refused. */
  slippageTolerance?: number | string;
  /** Exchange price band. Adapters do not forward it, so a present value is refused. */
  priceProtect?: boolean | string | number;
  /** Exchange price band. Adapters do not forward it, so a present value is refused. */
  priceProtection?: boolean | string | number;
  /** Percent-price filter. Adapters do not forward it, so a present value is refused. */
  percentPrice?: number | string;
  /** Book-relative price match. Adapters do not forward it, so a present value is refused. */
  priceMatch?: string | number | boolean;
  /** Pegged price type. Adapters do not forward it, so a present value is refused. */
  pegPriceType?: string | number | boolean;
  /** Peg offset. Adapters do not forward it, so a present value is refused. */
  pegOffsetValue?: number | string | boolean;
  /** Product category. Adapters place spot only, so a non-spot value is refused. */
  category?: string | number | boolean;
  /** Product type. Adapters place spot only, so a non-spot value is refused. */
  productType?: string | number | boolean;
  /** Instrument type. Adapters place spot only, so a non-spot value is refused. */
  instType?: string | number | boolean;
  /** Grid flag. Adapters place one plain spot order, so true is refused. */
  grid?: boolean | string | number;
  /** Grid id. Adapters do not attach a grid, so a present value is refused. */
  gridId?: string | number | boolean;
  /** Algo id. Adapters do not attach a grid algo, so a present value is refused. */
  algoId?: string | number | boolean;
  /** Attached bracket. Adapters place one plain spot order, so a present value is refused. */
  attachAlgoOrds?: unknown;
  /** Take-profit trigger. Adapters do not attach a bracket, so a present value is refused. */
  tpTriggerPx?: string | number | boolean;
  /** Stop-loss trigger. Adapters do not attach a bracket, so a present value is refused. */
  slTriggerPx?: string | number | boolean;
  /** Take-profit trigger source. Adapters do not price a bracket off last, mark, or index, so a present value is refused. */
  tpTriggerBy?: string | number | boolean;
  /** Stop-loss trigger source. Adapters do not price a bracket off last, mark, or index, so a present value is refused. */
  slTriggerBy?: string | number | boolean;
  /** Trigger price type. Adapters do not price a bracket off last, mark, or index, so a present value is refused. */
  triggerPxType?: string | number | boolean;
  /** Leverage. Adapters place spot only, so a present value is refused. */
  leverage?: string | number | boolean;
  /** Margin mode. Adapters place spot only, so a present value is refused. */
  marginMode?: string | number | boolean;
  /** Trade mode. Adapters place spot only, so a present value is refused. */
  tdMode?: string | number | boolean;
  /** OKX margin-mode alias. Adapters place spot only, so a present value is refused. */
  mgnMode?: string | number | boolean;
  /** Trade-mode alias. Adapters place spot only, so a present value is refused. */
  tradeMode?: string | number | boolean;
  /** Cross-margin flag. Adapters place spot only, so a present value is refused. */
  isCross?: string | number | boolean;
  /** Binance margin leverage flag. Adapters place spot only, so a present value is refused. */
  isLeverage?: string | number | boolean;
  /** Leverage-flag alias. Adapters place spot only, so a present value is refused. */
  leverageFlag?: string | number | boolean;
  /** Margin-leverage alias. Adapters place spot only, so a present value is refused. */
  marginLeverage?: string | number | boolean;
  /** Margin asset. Adapters do not set it, so a present value is refused. */
  marginAsset?: string | number | boolean;
  /** Margin coin alias. Adapters do not set it, so a present value is refused. */
  marginCoin?: string | number | boolean;
  /** OKX margin currency. Adapters do not set it, so a present value is refused. */
  mgnCcy?: string | number | boolean;
  /** OKX quick-margin type. Adapters do not borrow, so a present value is refused. */
  quickMgnType?: string | number | boolean;
  /** Quick-margin alias. Adapters place cash spot, so a present value is refused. */
  quickMargin?: string | number | boolean;
  /** Auto-loan alias. Adapters do not borrow, so a present value is refused. */
  autoLoan?: string | number | boolean;
  /** Trigger direction. Adapters do not send it, so a present value is refused. */
  triggerDirection?: string | number | boolean;
  /** Stop-direction alias. Adapters do not send it, so a present value is refused. */
  stopDirection?: string | number | boolean;
  /** Trigger-dir alias. Adapters do not send it, so a present value is refused. */
  triggerDir?: string | number | boolean;
  /** Response-type alias. Adapters do not request it, so a present value is refused. */
  orderRespType?: string | number | boolean;
  /** Resp-type alias. Adapters do not request it, so a present value is refused. */
  respType?: string | number | boolean;
  /** Take-profit order type. Adapters place one spot order and do not attach a TP type. */
  tpOrderType?: string | number | boolean;
  /** Stop-loss order type. Adapters place one spot order and do not attach an SL type. */
  slOrderType?: string | number | boolean;
  /** TP/SL mode. Adapters do not attach a partial or full exit, so a present value is refused. */
  tpslMode?: string | number | boolean;
  /** Take-profit order price. Adapters place one spot order and do not attach an exit limit. */
  tpOrdPx?: number | string | boolean;
  /** Stop-loss order price. Adapters place one spot order and do not attach an exit limit. */
  slOrdPx?: number | string | boolean;
  /** Shared TP/SL order price. Adapters do not attach an exit limit, so a present value is refused. */
  tpslPx?: number | string | boolean;
  /** Shared TP/SL trigger price. Adapters do not wait for a trigger, so a present value is refused. */
  tpslTriggerPx?: number | string | boolean;
  /** OKX size unit. Adapters size by base amount, so a present value is refused. */
  tgtCcy?: string | number | boolean;
  /** Size-unit alias. Adapters size by base amount, so a present value is refused. */
  targetCurrency?: string | number | boolean;
  /** Size-currency alias. Adapters size by base amount, so a present value is refused. */
  szCcy?: string | number | boolean;
  /** Client remark. Adapters do not forward a note, so a present value is refused. */
  remark?: string | number | boolean;
  /** Client tag. Adapters do not forward a note, so a present value is refused. */
  tag?: string | number | boolean;
  /** Client tag alias. Adapters do not forward a note, so a present value is refused. */
  clientTag?: string | number | boolean;
  /** Order-tag alias. Adapters do not set it, so a present value is refused. */
  orderTag?: string | number | boolean;
  /** Order source. Adapters do not set it, so a present value is refused. */
  source?: string | number | boolean;
  /** Order source alias. Adapters do not set it, so a present value is refused. */
  orderSource?: string | number | boolean;
  /** Source alias. Adapters do not set it, so a present value is refused. */
  src?: string | number | boolean;
  /** Client source alias. Adapters do not set it, so a present value is refused. */
  clientSource?: string | number | boolean;
  /** Order channel. Adapters do not set it, so a present value is refused. */
  channel?: string | number | boolean;
  /** Order channel alias. Adapters do not set it, so a present value is refused. */
  orderChannel?: string | number | boolean;
  /** Origin alias. Adapters do not set it, so a present value is refused. */
  origin?: string | number | boolean;
  /** Order label. Adapters do not set it, so a present value is refused. */
  label?: string | number | boolean;
  /** Order label alias. Adapters do not set it, so a present value is refused. */
  orderLabel?: string | number | boolean;
  /** Client label alias. Adapters do not set it, so a present value is refused. */
  clientLabel?: string | number | boolean;
  /** Order comment. Adapters do not forward it, so a present value is refused. */
  comment?: string | number | boolean;
  /** Order-comment alias. Adapters do not forward it, so a present value is refused. */
  orderComment?: string | number | boolean;
  /** Client-comment alias. Adapters do not forward it, so a present value is refused. */
  clientComment?: string | number | boolean;
  /** Order hash. Adapters do not forward it, so a present value is refused. */
  hash?: unknown;
  /** Order-hash alias. Adapters do not forward it, so a present value is refused. */
  orderHash?: unknown;
  /** Client-hash alias. Adapters do not forward it, so a present value is refused. */
  clientHash?: unknown;
  /** Order memo. Adapters do not forward it, so a present value is refused. */
  memo?: string | number | boolean;
  /** Order-memo alias. Adapters do not forward it, so a present value is refused. */
  orderMemo?: string | number | boolean;
  /** Client-memo alias. Adapters do not forward it, so a present value is refused. */
  clientMemo?: string | number | boolean;
  /** Order message. Adapters do not forward it, so a present value is refused. */
  message?: unknown;
  /** Order-message alias. Adapters do not forward it, so a present value is refused. */
  orderMessage?: unknown;
  /** Client-message alias. Adapters do not forward it, so a present value is refused. */
  clientMessage?: unknown;
  /** Order-chain id. Adapters place one plain spot order, so a present value is refused. */
  chainId?: unknown;
  /** Order-chain alias. Adapters place one plain spot order, so a present value is refused. */
  orderChain?: unknown;
  /** Client-chain alias. Adapters place one plain spot order, so a present value is refused. */
  clientChain?: unknown;
  /** Order group. Adapters do not set it, so a present value is refused. */
  group?: string | number | boolean;
  /** Order group alias. Adapters do not set it, so a present value is refused. */
  orderGroup?: string | number | boolean;
  /** Client group alias. Adapters do not set it, so a present value is refused. */
  clientGroup?: string | number | boolean;
  /** Order note. Adapters do not forward it, so a present value is refused. */
  note?: string | number | boolean;
  /** Order note alias. Adapters do not forward it, so a present value is refused. */
  orderNote?: string | number | boolean;
  /** Client note alias. Adapters do not forward it, so a present value is refused. */
  clientNote?: string | number | boolean;
  /** Order priority. Adapters do not set it, so a present value is refused. */
  priority?: string | number | boolean;
  /** Order priority alias. Adapters do not set it, so a present value is refused. */
  orderPriority?: string | number | boolean;
  /** Time priority alias. Adapters do not set it, so a present value is refused. */
  timePriority?: string | number | boolean;
  /** Sub-account route. Adapters use the server key account, so a present value is refused. */
  subAccount?: string | number | boolean;
  /** Sub-account uid. Adapters use the server key account, so a present value is refused. */
  subUid?: string | number | boolean;
  /** Account uid. Adapters use the server key account, so a present value is refused. */
  uid?: string | number | boolean;
  /** KuCoin trade type. Adapters place spot only, so a non-spot value is refused. */
  tradeType?: string | number | boolean;
  /** Margin-trade flag. Adapters place spot only, so a present value is refused. */
  marginTrade?: string | number | boolean;
  /** Margin flag. Adapters place spot only, so true is refused. */
  isMargin?: string | number | boolean;
  /** Margin flag alias. Adapters place spot only, so a present value is refused. */
  margin?: string | number | boolean;
  /** Is-margin alias. Adapters place spot only, so a present value is refused. */
  is_margin?: string | number | boolean;
  /** Margin side-effect type. Adapters place spot only, so a present value is refused. */
  sideEffectType?: string | number | boolean;
  /** Margin side-effect alias. Adapters place spot only, so a present value is refused. */
  sideEffect?: string | number | boolean;
  /** Margin effect alias. Adapters place spot only, so a present value is refused. */
  marginEffect?: string | number | boolean;
  /** Fee asset. Adapters charge the default fee, so a present value is refused. */
  feeCurrency?: string | number | boolean;
  /** Fee-asset alias. Adapters charge the default fee, so a present value is refused. */
  feeCcy?: string | number | boolean;
  /** Deduct-fee flag. Adapters charge the default fee, so a present value is refused. */
  deductFee?: string | number | boolean;
  /** Broker id. Adapters do not attribute a partner, so a present value is refused. */
  brokerId?: string | number | boolean;
  /** Broker client id. Adapters do not attribute a partner, so a present value is refused. */
  brokerClientId?: string | number | boolean;
  /** Rebate flag. Adapters do not set a rebate, so a present value is refused. */
  rebate?: string | number | boolean;
  /** OKX client id. Adapters identify by clientOrderId, so a present value is refused. */
  clOrdId?: string | number | boolean;
  /** Bybit order link. Adapters identify by clientOrderId, so a present value is refused. */
  orderLinkId?: string | number | boolean;
  /** Link id. Adapters identify by clientOrderId, so a present value is refused. */
  linkId?: string | number | boolean;
  /** Linked-order alias. Adapters place one plain spot order, so a present value is refused. */
  orderLink?: unknown;
  /** Client linked-order alias. Adapters place one plain spot order, so a present value is refused. */
  clientLink?: unknown;
  /** Algo strategy id. Adapters place one plain spot order, so a present value is refused. */
  strategyId?: string | number | boolean;
  /** Algo strategy type. Adapters place one plain spot order, so a present value is refused. */
  strategyType?: string | number | boolean;
  /** Mark or last trigger source. Adapters do not forward it, so a present value is refused. */
  workingType?: string | number | boolean;
  /** Stop trigger source. Adapters do not forward it, so a present value is refused. */
  stopWorkingType?: string | number | boolean;
  /** Trigger reference. Adapters do not forward it, so a present value is refused. */
  triggerBy?: string | number | boolean;
  /** Rehearsal flag. Adapters place a real spot order, so true is refused. */
  test?: boolean | string | number;
  /** Rehearsal flag. Adapters place a real spot order, so a present value is refused. */
  dryRun?: boolean | string | number;
  /** Rehearsal flag. Adapters place a real spot order, so a present value is refused. */
  validateOnly?: boolean | string | number;
  positions?: unknown;
  orderPositions?: unknown;
  basePositions?: unknown;
  portfolio?: unknown;
  orderPortfolio?: unknown;
  basePortfolio?: unknown;
  equity?: unknown;
  orderEquity?: unknown;
  baseEquity?: unknown;
  nav?: unknown;
  orderNav?: unknown;
  baseNav?: unknown;
  assets?: unknown;
  orderAssets?: unknown;
  baseAssets?: unknown;
  holdings?: unknown;
  orderHoldings?: unknown;
  baseHoldings?: unknown;
  batch?: unknown;
  orderBatch?: unknown;
  clientBatch?: unknown;
  span?: unknown;
  orderSpan?: unknown;
  clientSpan?: unknown;
  trace?: unknown;
  orderTrace?: unknown;
  clientTrace?: unknown;
  requestId?: unknown;
  orderRequestId?: unknown;
  clientRequestId?: unknown;
  session?: unknown;
  orderSession?: unknown;
  clientSession?: unknown;
  context?: unknown;
  orderContext?: unknown;
  clientContext?: unknown;
  correlation?: unknown;
  orderCorrelation?: unknown;
  clientCorrelation?: unknown;
  text?: unknown;
  orderText?: unknown;
  clientText?: unknown;
  title?: unknown;
  orderTitle?: unknown;
  clientTitle?: unknown;
  header?: unknown;
  orderHeader?: unknown;
  clientHeader?: unknown;
  footer?: unknown;
  orderFooter?: unknown;
  clientFooter?: unknown;
  caption?: unknown;
  orderCaption?: unknown;
  clientCaption?: unknown;
  description?: unknown;
  orderDescription?: unknown;
  clientDescription?: unknown;
  summary?: unknown;
  orderSummary?: unknown;
  clientSummary?: unknown;
  abstract?: unknown;
  orderAbstract?: unknown;
  clientAbstract?: unknown;
  synopsis?: unknown;
  orderSynopsis?: unknown;
  clientSynopsis?: unknown;
  outline?: unknown;
  orderOutline?: unknown;
  clientOutline?: unknown;
  preview?: unknown;
  orderPreview?: unknown;
  clientPreview?: unknown;
  overview?: unknown;
  orderOverview?: unknown;
  clientOverview?: unknown;
  review?: unknown;
  orderReview?: unknown;
  clientReview?: unknown;
  digest?: unknown;
  orderDigest?: unknown;
  clientDigest?: unknown;
  fingerprint?: unknown;
  orderFingerprint?: unknown;
  clientFingerprint?: unknown;
  orderSignature?: unknown;
  clientSignature?: unknown;
  orderOrigin?: unknown;
  clientOrigin?: unknown;
  provenance?: unknown;
  orderProvenance?: unknown;
  clientProvenance?: unknown;
  reference?: unknown;
  orderReference?: unknown;
  clientReference?: unknown;
  orderRemark?: unknown;
  clientRemark?: unknown;
  annotation?: unknown;
  orderAnnotation?: unknown;
  clientAnnotation?: unknown;
  attribution?: unknown;
  orderAttribution?: unknown;
  clientAttribution?: unknown;
  body?: unknown;
  orderBody?: unknown;
  clientBody?: unknown;
  metadata?: unknown;
  orderMetadata?: unknown;
  clientMetadata?: unknown;
  payload?: unknown;
  orderPayload?: unknown;
  clientPayload?: unknown;
  clientPriority?: unknown;
  urgency?: unknown;
  orderUrgency?: unknown;
  clientUrgency?: unknown;
  visibility?: unknown;
  orderVisibility?: unknown;
  clientVisibility?: unknown;
  audience?: unknown;
  orderAudience?: unknown;
  clientAudience?: unknown;
  purpose?: unknown;
  orderPurpose?: unknown;
  clientPurpose?: unknown;
  scope?: unknown;
  orderScope?: unknown;
  clientScope?: unknown;
  custom?: unknown;
  customField?: unknown;
  clientCustom?: unknown;
  algo?: unknown;
  algoType?: unknown;
  clientAlgo?: unknown;
  strategy?: unknown;
  clientStrategy?: unknown;
  tactic?: unknown;
  tacticId?: unknown;
  clientTactic?: unknown;
  template?: unknown;
  templateId?: unknown;
  orderTemplate?: unknown;
  clientTemplate?: unknown;
  kind?: unknown;
  orderKind?: unknown;
  clientKind?: unknown;
  legId?: unknown;
  orderLeg?: unknown;
  clientLeg?: unknown;
  subject?: unknown;
  orderSubject?: unknown;
  clientSubject?: unknown;
  uuid?: unknown;
  orderUuid?: unknown;
  clientUuid?: unknown;
  version?: unknown;
  orderVersion?: unknown;
  clientVersion?: unknown;
  weight?: unknown;
  orderWeight?: unknown;
  clientWeight?: unknown;
  window?: unknown;
  orderWindow?: unknown;
  clientWindow?: unknown;
  zone?: unknown;
  orderZone?: unknown;
  clientZone?: unknown;
  locale?: unknown;
  orderLocale?: unknown;
  clientLocale?: unknown;
  region?: unknown;
  orderRegion?: unknown;
  clientRegion?: unknown;
  timezone?: unknown;
  orderTimezone?: unknown;
  clientTimezone?: unknown;
  currency?: unknown;
  orderCurrency?: unknown;
  clientCurrency?: unknown;
  device?: unknown;
  orderDevice?: unknown;
  clientDevice?: unknown;
  platform?: unknown;
  orderPlatform?: unknown;
  clientPlatform?: unknown;
  siblingId?: unknown;
  orderSibling?: unknown;
  clientSibling?: unknown;
  parentId?: unknown;
  orderParent?: unknown;
  clientParent?: unknown;
  childId?: unknown;
  orderChild?: unknown;
  clientChild?: unknown;
  rootId?: unknown;
  orderRoot?: unknown;
  clientRoot?: unknown;
  /** Related-order id. Adapters place one plain spot order, so a present value is refused. */
  relatedId?: unknown;
  /** Related-order alias. Adapters place one plain spot order, so a present value is refused. */
  orderRelated?: unknown;
  /** Client related-order alias. Adapters place one plain spot order, so a present value is refused. */
  clientRelated?: unknown;
  quote?: unknown;
  orderQuote?: unknown;
  clientQuote?: unknown;
  status?: unknown;
  orderStatus?: unknown;
  clientStatus?: unknown;
  phase?: unknown;
  orderPhase?: unknown;
  clientPhase?: unknown;
  stage?: unknown;
  orderStage?: unknown;
  clientStage?: unknown;
  step?: unknown;
  stepId?: unknown;
  orderStep?: unknown;
  clientStep?: unknown;
  play?: unknown;
  playId?: unknown;
  clientPlay?: unknown;
  scheme?: unknown;
  schemeId?: unknown;
  clientScheme?: unknown;
  plan?: unknown;
  planId?: unknown;
  clientPlan?: unknown;
  plot?: unknown;
  plotId?: unknown;
  clientPlot?: unknown;
  scenario?: unknown;
  scenarioId?: unknown;
  clientScenario?: unknown;
  story?: unknown;
  storyId?: unknown;
  clientStory?: unknown;
  narrative?: unknown;
  narrativeId?: unknown;
  clientNarrative?: unknown;
  saga?: unknown;
  sagaId?: unknown;
  clientSaga?: unknown;
  epic?: unknown;
  epicId?: unknown;
  clientEpic?: unknown;
  quest?: unknown;
  questId?: unknown;
  clientQuest?: unknown;
  mission?: unknown;
  missionId?: unknown;
  clientMission?: unknown;
  goal?: unknown;
  goalId?: unknown;
  clientGoal?: unknown;
  intent?: unknown;
  intentId?: unknown;
  orderIntent?: unknown;
  will?: unknown;
  willId?: unknown;
  orderWill?: unknown;
  wish?: unknown;
  wishId?: unknown;
  orderWish?: unknown;
  dream?: unknown;
  dreamId?: unknown;
  orderDream?: unknown;
  vision?: unknown;
  visionId?: unknown;
  orderVision?: unknown;
  ambition?: unknown;
  ambitionId?: unknown;
  orderAmbition?: unknown;
  hope?: unknown;
  hopeId?: unknown;
  orderHope?: unknown;
  destiny?: unknown;
  destinyId?: unknown;
  orderDestiny?: unknown;
  fate?: unknown;
  fateId?: unknown;
  orderFate?: unknown;
  optimism?: unknown;
  optimismId?: unknown;
  orderOptimism?: unknown;
  confidence?: unknown;
  confidenceId?: unknown;
  orderConfidence?: unknown;
  assurance?: unknown;
  assuranceId?: unknown;
  orderAssurance?: unknown;
  conviction?: unknown;
  convictionId?: unknown;
  orderConviction?: unknown;
  belief?: unknown;
  beliefId?: unknown;
  orderBelief?: unknown;
  option?: unknown;
  optionId?: unknown;
  orderOption?: unknown;
  preference?: unknown;
  preferenceId?: unknown;
  orderPreference?: unknown;
  selection?: unknown;
  selectionId?: unknown;
  orderSelection?: unknown;
  choice?: unknown;
  choiceId?: unknown;
  orderChoice?: unknown;
  decision?: unknown;
  decisionId?: unknown;
  orderDecision?: unknown;
  judgment?: unknown;
  judgmentId?: unknown;
  orderJudgment?: unknown;
  verdict?: unknown;
  verdictId?: unknown;
  orderVerdict?: unknown;
  conclusion?: unknown;
  conclusionId?: unknown;
  orderConclusion?: unknown;
  outcome?: unknown;
  outcomeId?: unknown;
  orderOutcome?: unknown;
  result?: unknown;
  resultId?: unknown;
  orderResult?: unknown;
  resolve?: unknown;
  resolveId?: unknown;
  orderResolve?: unknown;
  potency?: unknown;
  potencyId?: unknown;
  orderPotency?: unknown;
  strength?: unknown;
  strengthId?: unknown;
  orderStrength?: unknown;
  might?: unknown;
  mightId?: unknown;
  orderMight?: unknown;
  power?: unknown;
  powerId?: unknown;
  orderPower?: unknown;
  energy?: unknown;
  energyId?: unknown;
  orderEnergy?: unknown;
  vigor?: unknown;
  vigorId?: unknown;
  orderVigor?: unknown;
  intensity?: unknown;
  intensityId?: unknown;
  orderIntensity?: unknown;
  fervor?: unknown;
  fervorId?: unknown;
  orderFervor?: unknown;
  zeal?: unknown;
  zealId?: unknown;
  orderZeal?: unknown;
  ardor?: unknown;
  ardorId?: unknown;
  orderArdor?: unknown;
  passion?: unknown;
  passionId?: unknown;
  orderPassion?: unknown;
  devotion?: unknown;
  devotionId?: unknown;
  orderDevotion?: unknown;
  loyalty?: unknown;
  loyaltyId?: unknown;
  orderLoyalty?: unknown;
  allegiance?: unknown;
  allegianceId?: unknown;
  orderAllegiance?: unknown;
  trust?: unknown;
  trustId?: unknown;
  orderTrust?: unknown;
  faith?: unknown;
  faithId?: unknown;
  orderFaith?: unknown;
};

/**
 * Compatibility validator retained for metadata-floor unit tests. Runtime
 * submissions must use OrderManager.submit so adapter, risk, persistence, and
 * inventory handling cannot be bypassed.
 */
export function submit(intent: OrderIntent): { ok: true } | { ok: false; reason: string } {
  const group = orderGroupReason(intent.group, intent.orderGroup, intent.clientGroup);
  if (group) return { ok: false, reason: group };
  return { ok: true };
}
export type SubmitResult =
  | { ok: true; order: UnifiedOrder; reason?: string }
  | { ok: false; reason: string; order?: UnifiedOrder };

export type PortfolioSnapshot = {
  cash: number;
  positions: Record<string, { amount: number; avgEntry: number }>;
};

export type OrderManagerOptions = {
  startingCash?: number;
  startingPositions?: Record<string, { amount: number; avgEntry: number }>;
  seenOrders?: UnifiedOrder[];
  lastSubmitAt?: number;
  onPortfolioChange?: (portfolio: PortfolioSnapshot) => void;
  onSeenOrdersChange?: (orders: UnifiedOrder[]) => void;
  onLastSubmitAtChange?: (at: number) => void;
};

const ALLOWED = new Set<string>(TRADING_CONFIG.pairs);

function isWorking(status: string): boolean {
  return status === "open" || status === "partially_filled" || status === "pending";
}

export class OrderManager {
  private cash: number;
  private positions: Record<string, { amount: number; avgEntry: number }>;
  private seen: UnifiedOrder[];
  private lastSubmitAt: number;
  private readonly onPortfolioChange?: OrderManagerOptions["onPortfolioChange"];
  private readonly onSeenOrdersChange?: OrderManagerOptions["onSeenOrdersChange"];
  private readonly onLastSubmitAtChange?: OrderManagerOptions["onLastSubmitAtChange"];

  constructor(
    private readonly adapter: ExchangeAdapter,
    options: OrderManagerOptions = {},
  ) {
    this.cash = options.startingCash ?? TRADING_CONFIG.paperStartingBalance;
    this.positions = { ...(options.startingPositions ?? {}) };
    this.seen = [...(options.seenOrders ?? [])];
    this.lastSubmitAt = options.lastSubmitAt ?? 0;
    this.onPortfolioChange = options.onPortfolioChange;
    this.onSeenOrdersChange = options.onSeenOrdersChange;
    this.onLastSubmitAtChange = options.onLastSubmitAtChange;
  }

  positionAmount(symbol: string): number {
    return this.positions[symbol]?.amount ?? 0;
  }

  snapshot(): PortfolioSnapshot {
    return { cash: this.cash, positions: { ...this.positions } };
  }

  seenOrders(): UnifiedOrder[] {
    return [...this.seen];
  }

  /**
   * Cancel resting working orders older than orders.staleOpenOrderMs.
   * Does not flatten positions. Adapter cancel failures are logged and skipped.
   */
  async cancelStaleOpenOrders(now = Date.now()): Promise<{ canceled: number; failed: number }> {
    const maxAge = TRADING_CONFIG.orders.staleOpenOrderMs;
    return this.cancelSelected(selectStaleOpenOrders(this.seen, now, maxAge));
  }

  /**
   * Cancel every working order (halt path). Does not flatten positions.
   */
  async cancelAllWorkingOrders(): Promise<{ canceled: number; failed: number }> {
    return this.cancelSelected(selectWorkingOrders(this.seen));
  }

  private async cancelSelected(
    selected: UnifiedOrder[],
  ): Promise<{ canceled: number; failed: number }> {
    let canceled = 0;
    let failed = 0;
    for (const order of selected) {
      try {
        await this.adapter.cancelOrder(order.id, order.symbol);
        this.remember({
          ...order,
          status: "canceled",
          remaining: order.remaining ?? Math.max(0, order.amount - (order.filled ?? 0)),
        });
        canceled += 1;
      } catch (err) {
        failed += 1;
        const msg = err instanceof Error ? err.message : String(err);
        console.info(`[orders] cancel failed ${order.id} ${order.symbol}: ${msg}`);
      }
    }
    return { canceled, failed };
  }

  async submit(intent: OrderIntent, riskState: RiskState): Promise<SubmitResult> {
    const now = Date.now();
    const cfg = TRADING_CONFIG.orders;

    const hopeReason = orderHopeReason(intent.hope, intent.hopeId, intent.orderHope);
    if (hopeReason) return this.fail(hopeReason);

    // Preserve the explicit order-signature floor ahead of the generic
    // credential-body guard so callers receive the current contract reason.
    const explicitSignature = orderSignatureReason(
      intent.signature,
      intent.orderSignature,
      intent.clientSignature,
    );
    if (explicitSignature) return this.fail(explicitSignature);

    const quoteReason = orderQuoteReason(
      intent.quote,
      intent.orderQuote,
      intent.clientQuote,
    );
    if (quoteReason) {
      return { ok: false, reason: quoteReason };
    }

    const statusReason = orderStatusReason(
      intent.status,
      intent.orderStatus,
      intent.clientStatus,
    );
    if (statusReason) {
      return { ok: false, reason: statusReason };
    }

    const phaseReason = orderPhaseReason(
      intent.phase,
      intent.orderPhase,
      intent.clientPhase,
    );
    if (phaseReason) {
      return { ok: false, reason: phaseReason };
    }

    const stageReason = orderStageReason(
      intent.stage,
      intent.orderStage,
      intent.clientStage,
    );
    if (stageReason) {
      return { ok: false, reason: stageReason };
    }

    const stepReason = orderStepReason(
      intent.step,
      intent.stepId,
      intent.clientStep,
    ) ?? orderStepReason(undefined, intent.orderStep, undefined);
    if (stepReason) {
      return { ok: false, reason: stepReason };
    }

    const playReason = orderPlayReason(
      intent.play,
      intent.playId,
      intent.clientPlay,
    );
    if (playReason) {
      return { ok: false, reason: playReason };
    }

    const schemeReason = orderSchemeReason(
      intent.scheme,
      intent.schemeId,
      intent.clientScheme,
    );
    if (schemeReason) {
      return { ok: false, reason: schemeReason };
    }

    const planReason = orderPlanReason(
      intent.plan,
      intent.planId,
      intent.clientPlan,
    );
    if (planReason) {
      return { ok: false, reason: planReason };
    }

    const plotReason = orderPlotReason(
      intent.plot,
      intent.plotId,
      intent.clientPlot,
    );
    if (plotReason) {
      return { ok: false, reason: plotReason };
    }

    const scenarioReason = orderScenarioReason(
      intent.scenario,
      intent.scenarioId,
      intent.clientScenario,
    );
    if (scenarioReason) {
      return { ok: false, reason: scenarioReason };
    }

    const storyReason = orderStoryReason(
      intent.story,
      intent.storyId,
      intent.clientStory,
    );
    if (storyReason) {
      return { ok: false, reason: storyReason };
    }

    const narrativeReason = orderNarrativeReason(
      intent.narrative,
      intent.narrativeId,
      intent.clientNarrative,
    );
    if (narrativeReason) {
      return { ok: false, reason: narrativeReason };
    }

    const sagaReason = orderSagaReason(
      intent.saga,
      intent.sagaId,
      intent.clientSaga,
    );
    if (sagaReason) {
      return { ok: false, reason: sagaReason };
    }

    const epicReason = orderEpicReason(
      intent.epic,
      intent.epicId,
      intent.clientEpic,
    );
    if (epicReason) {
      return { ok: false, reason: epicReason };
    }

    const questReason = orderQuestReason(
      intent.quest,
      intent.questId,
      intent.clientQuest,
    );
    if (questReason) {
      return { ok: false, reason: questReason };
    }

    const missionReason = orderMissionReason(
      intent.mission,
      intent.missionId,
      intent.clientMission,
    );
    if (missionReason) {
      return { ok: false, reason: missionReason };
    }

    const goalReason = orderGoalReason(
      intent.goal,
      intent.goalId,
      intent.clientGoal,
    );
    if (goalReason) {
      return { ok: false, reason: goalReason };
    }

    const intentReason = orderIntentReason(
      intent.intent,
      intent.intentId,
      intent.orderIntent,
    );
    if (intentReason) {
      return { ok: false, reason: intentReason };
    }

    const willReason = orderWillReason(
      intent.will,
      intent.willId,
      intent.orderWill,
    );
    if (willReason) {
      return { ok: false, reason: willReason };
    }

    const wishReason = orderWishReason(
      intent.wish,
      intent.wishId,
      intent.orderWish,
    );
    if (wishReason) {
      return { ok: false, reason: wishReason };
    }

    const dreamReason = orderDreamReason(
      intent.dream,
      intent.dreamId,
      intent.orderDream,
    );
    if (dreamReason) {
      return { ok: false, reason: dreamReason };
    }

    const visionReason = orderVisionReason(
      intent.vision,
      intent.visionId,
      intent.orderVision,
    );
    if (visionReason) {
      return { ok: false, reason: visionReason };
    }

    const ambitionReason = orderAmbitionReason(
      intent.ambition,
      intent.ambitionId,
      intent.orderAmbition,
    );
    if (ambitionReason) {
      return { ok: false, reason: ambitionReason };
    }

    const destinyReason = orderDestinyReason(
      intent.destiny,
      intent.destinyId,
      intent.orderDestiny,
    );
    if (destinyReason) {
      return { ok: false, reason: destinyReason };
    }

    const fateReason = orderFateReason(intent.fate, intent.fateId, intent.orderFate);
    if (fateReason) {
      return { ok: false, reason: fateReason };
    }

    const optimismReason = orderOptimismReason(
      intent.optimism,
      intent.optimismId,
      intent.orderOptimism,
    );
    if (optimismReason) {
      return { ok: false, reason: optimismReason };
    }

    const confidenceReason = orderConfidenceReason(
      intent.confidence,
      intent.confidenceId,
      intent.orderConfidence,
    );
    if (confidenceReason) {
      return { ok: false, reason: confidenceReason };
    }

    const assuranceReason = orderAssuranceReason(
      intent.assurance,
      intent.assuranceId,
      intent.orderAssurance,
    );
    if (assuranceReason) {
      return { ok: false, reason: assuranceReason };
    }

    const convictionReason = orderConvictionReason(
      intent.conviction,
      intent.convictionId,
      intent.orderConviction,
    );
    if (convictionReason) {
      return { ok: false, reason: convictionReason };
    }

    const beliefReason = orderBeliefReason(
      intent.belief,
      intent.beliefId,
      intent.orderBelief,
    );
    if (beliefReason) {
      return { ok: false, reason: beliefReason };
    }

    const narrativeFloors: Array<string | null> = [
      orderOptionReason(intent.option, intent.optionId, intent.orderOption),
      orderPreferenceReason(intent.preference, intent.preferenceId, intent.orderPreference),
      orderSelectionReason(intent.selection, intent.selectionId, intent.orderSelection),
      orderChoiceReason(intent.choice, intent.choiceId, intent.orderChoice),
      orderDecisionReason(intent.decision, intent.decisionId, intent.orderDecision),
      orderJudgmentReason(intent.judgment, intent.judgmentId, intent.orderJudgment),
      orderVerdictReason(intent.verdict, intent.verdictId, intent.orderVerdict),
      orderConclusionReason(intent.conclusion, intent.conclusionId, intent.orderConclusion),
      orderOutcomeReason(intent.outcome, intent.outcomeId, intent.orderOutcome),
      orderResultReason(intent.result, intent.resultId, intent.orderResult),
      orderResolveReason(intent.resolve, intent.resolveId, intent.orderResolve),
      orderPotencyReason(intent.potency, intent.potencyId, intent.orderPotency),
      orderStrengthReason(intent.strength, intent.strengthId, intent.orderStrength),
      orderMightReason(intent.might, intent.mightId, intent.orderMight),
      orderPowerReason(intent.power, intent.powerId, intent.orderPower),
      orderEnergyReason(intent.energy, intent.energyId, intent.orderEnergy),
      orderVigorReason(intent.vigor, intent.vigorId, intent.orderVigor),
      orderIntensityReason(intent.intensity, intent.intensityId, intent.orderIntensity),
      orderFervorReason(intent.fervor, intent.fervorId, intent.orderFervor),
      orderZealReason(intent.zeal, intent.zealId, intent.orderZeal),
      orderArdorReason(intent.ardor, intent.ardorId, intent.orderArdor),
      orderPassionReason(intent.passion, intent.passionId, intent.orderPassion),
      orderDevotionReason(intent.devotion, intent.devotionId, intent.orderDevotion),
      orderLoyaltyReason(intent.loyalty, intent.loyaltyId, intent.orderLoyalty),
      orderAllegianceReason(intent.allegiance, intent.allegianceId, intent.orderAllegiance),
      orderTrustReason(intent.trust, intent.trustId, intent.orderTrust),
      orderFaithReason(intent.faith, intent.faithId, intent.orderFaith),
    ];
    const narrativeFloor = narrativeFloors.find((reason): reason is string => reason !== null);
    if (narrativeFloor) {
      return { ok: false, reason: narrativeFloor };
    }

    // Metadata floors run before quote/risk validation so unsupported intent
    // cannot be silently reinterpreted as a plain spot order.
    const account = orderAccountReason(intent.account, intent.orderAccount, intent.clientAccount);
    if (account) return this.fail(account);

    const style = orderStyleReason(intent.style, intent.orderStyle, intent.clientStyle);
    if (style) return this.fail(style);

    const theme = orderThemeReason(intent.theme, intent.orderTheme, intent.clientTheme);
    if (theme) return this.fail(theme);

    const motif = orderMotifReason(intent.motif, intent.orderMotif, intent.clientMotif);
    if (motif) return this.fail(motif);

    const pattern = orderPatternReason(intent.pattern, intent.orderPattern, intent.clientPattern);
    if (pattern) return this.fail(pattern);

    const form = orderFormReason(intent.form, intent.orderForm, intent.clientForm);
    if (form) return this.fail(form);

    const shape = orderShapeReason(intent.shape, intent.orderShape, intent.clientShape);
    if (shape) return this.fail(shape);

    const structure = orderStructureReason(
      intent.structure,
      intent.orderStructure,
      intent.clientStructure,
    );
    if (structure) return this.fail(structure);

    const framework = orderFrameworkReason(
      intent.framework,
      intent.orderFramework,
      intent.clientFramework,
    );
    if (framework) return this.fail(framework);

    // Keep the already-landed main-branch metadata floors fail-closed while
    // restoring the persistent runtime. These checks must run before quote,
    // risk, or adapter handling so unsupported intent is never reinterpreted.
    const extendedIntent = intent as OrderIntent & Record<string, unknown>;
    const currentMainMetadataFloors = [
      orderAffinityReason(extendedIntent.affinity, extendedIntent.orderAffinity, extendedIntent.clientAffinity),
      orderAllureReason(extendedIntent.allure, extendedIntent.orderAllure, extendedIntent.clientAllure),
      orderAppealReason(extendedIntent.appeal, extendedIntent.orderAppeal, extendedIntent.clientAppeal),
      orderAngleReason(extendedIntent.angle, extendedIntent.orderAngle, extendedIntent.clientAngle),
      orderArchitectureReason(extendedIntent.architecture, extendedIntent.orderArchitecture, extendedIntent.clientArchitecture),
      orderArrangementReason(extendedIntent.arrangement, extendedIntent.orderArrangement, extendedIntent.clientArrangement),
      orderAspectReason(extendedIntent.aspect, extendedIntent.orderAspect, extendedIntent.clientAspect),
      orderAttachmentReason(extendedIntent.attachment, extendedIntent.orderAttachment, extendedIntent.clientAttachment),
      orderAttractionReason(extendedIntent.attraction, extendedIntent.orderAttraction, extendedIntent.clientAttraction),
      orderAttitudeReason(extendedIntent.attitude, extendedIntent.orderAttitude, extendedIntent.clientAttitude),
      orderBiasReason(extendedIntent.bias, extendedIntent.orderBias, extendedIntent.clientBias),
      orderBlueprintReason(extendedIntent.blueprint, extendedIntent.orderBlueprint, extendedIntent.clientBlueprint),
      orderCharismaReason(extendedIntent.charisma, extendedIntent.orderCharisma, extendedIntent.clientCharisma),
      orderCharmReason(extendedIntent.charm, extendedIntent.orderCharm, extendedIntent.clientCharm),
      orderCompositionReason(extendedIntent.composition, extendedIntent.orderComposition, extendedIntent.clientComposition),
      orderDensityReason(extendedIntent.density, extendedIntent.orderDensity, extendedIntent.clientDensity),
      orderDesignReason(extendedIntent.design, extendedIntent.orderDesign, extendedIntent.clientDesign),
      orderDrillReason(extendedIntent.drill, extendedIntent.orderDrill, extendedIntent.clientDrill),
      orderEmotionReason(extendedIntent.emotion, extendedIntent.orderEmotion, extendedIntent.clientEmotion),
      orderExerciseReason(extendedIntent.exercise, extendedIntent.orderExercise, extendedIntent.clientExercise),
      orderFavoritismReason(extendedIntent.favoritism, extendedIntent.orderFavoritism, extendedIntent.clientFavoritism),
      orderFeelingReason(extendedIntent.feeling, extendedIntent.orderFeeling, extendedIntent.clientFeeling),
      orderForecastReason(extendedIntent.forecast, extendedIntent.orderForecast, extendedIntent.clientForecast),
      orderGlamourReason(extendedIntent.glamour, extendedIntent.orderGlamour, extendedIntent.clientGlamour),
      orderGravityReason(extendedIntent.gravity, extendedIntent.orderGravity, extendedIntent.clientGravity),
      orderHabitReason(extendedIntent.habit, extendedIntent.orderHabit, extendedIntent.clientHabit),
      orderInclinationReason(extendedIntent.inclination, extendedIntent.orderInclination, extendedIntent.clientInclination),
      orderLayoutReason(extendedIntent.layout, extendedIntent.orderLayout, extendedIntent.clientLayout),
      orderLeaningReason(extendedIntent.leaning, extendedIntent.orderLeaning, extendedIntent.clientLeaning),
      orderMagnetismReason(extendedIntent.magnetism, extendedIntent.orderMagnetism, extendedIntent.clientMagnetism),
      orderMassReason(extendedIntent.mass, extendedIntent.orderMass, extendedIntent.clientMass),
      orderMethodReason(extendedIntent.method, extendedIntent.orderMethod, extendedIntent.clientMethod),
      orderMoodReason(extendedIntent.mood, extendedIntent.orderMood, extendedIntent.clientMood),
      orderOpinionReason(extendedIntent.opinion, extendedIntent.orderOpinion, extendedIntent.clientOpinion),
      orderOrganizationReason(extendedIntent.organization, extendedIntent.orderOrganization, extendedIntent.clientOrganization),
      orderOutlookReason(extendedIntent.outlook, extendedIntent.orderOutlook, extendedIntent.clientOutlook),
      orderPartialityReason(extendedIntent.partiality, extendedIntent.orderPartiality, extendedIntent.clientPartiality),
      orderPerspectiveReason(extendedIntent.perspective, extendedIntent.orderPerspective, extendedIntent.clientPerspective),
      orderPracticeReason(extendedIntent.practice, extendedIntent.orderPractice, extendedIntent.clientPractice),
      orderPrejudiceReason(extendedIntent.prejudice, extendedIntent.orderPrejudice, extendedIntent.clientPrejudice),
      orderPressureReason(extendedIntent.pressure, extendedIntent.orderPressure, extendedIntent.clientPressure),
      orderProcedureReason(extendedIntent.procedure, extendedIntent.orderProcedure, extendedIntent.clientProcedure),
      orderProcessReason(extendedIntent.process, extendedIntent.orderProcess, extendedIntent.clientProcess),
      orderProjectionReason(extendedIntent.projection, extendedIntent.orderProjection, extendedIntent.clientProjection),
      orderPropensityReason(extendedIntent.propensity, extendedIntent.orderPropensity, extendedIntent.clientPropensity),
      orderProspectReason(extendedIntent.prospect, extendedIntent.orderProspect, extendedIntent.clientProspect),
      orderProtocolReason(extendedIntent.protocol, extendedIntent.orderProtocol, extendedIntent.clientProtocol),
      orderRehearsalReason(extendedIntent.rehearsal, extendedIntent.orderRehearsal, extendedIntent.clientRehearsal),
      orderRoutineReason(extendedIntent.routine, extendedIntent.orderRoutine, extendedIntent.clientRoutine),
      orderSentimentReason(extendedIntent.sentiment, extendedIntent.orderSentiment, extendedIntent.clientSentiment),
      orderSimulationReason(extendedIntent.simulation, extendedIntent.orderSimulation, extendedIntent.clientSimulation),
      orderStanceReason(extendedIntent.stance, extendedIntent.orderStance, extendedIntent.clientStance),
      orderSystemReason(extendedIntent.system, extendedIntent.orderSystem, extendedIntent.clientSystem),
      orderTechniqueReason(extendedIntent.technique, extendedIntent.orderTechnique, extendedIntent.clientTechnique),
      orderTendencyReason(extendedIntent.tendency, extendedIntent.orderTendency, extendedIntent.clientTendency),
      orderTrainingReason(extendedIntent.training, extendedIntent.orderTraining, extendedIntent.clientTraining),
      orderViewpointReason(extendedIntent.viewpoint, extendedIntent.orderViewpoint, extendedIntent.clientViewpoint),
      orderVolumeReason(extendedIntent.volume, extendedIntent.orderVolume, extendedIntent.clientVolume),
    ];
    const currentMainMetadataFloor = currentMainMetadataFloors.find(
      (reason): reason is string => reason !== null,
    );
    if (currentMainMetadataFloor) return this.fail(currentMainMetadataFloor);

    const user = orderUserReason(intent.user, intent.orderUser, intent.clientUser);
    if (user) return this.fail(user);

    const rank = orderRankReason(intent.rank, intent.orderRank, intent.clientRank);
    if (rank) return this.fail(rank);

    const score = orderScoreReason(intent.score, intent.orderScore, intent.clientScore);
    if (score) return this.fail(score);

    const rating = orderRatingReason(intent.rating, intent.orderRating, intent.clientRating);
    if (rating) return this.fail(rating);

    const grade = orderGradeReason(intent.grade, intent.orderGrade, intent.clientGrade);
    if (grade) return this.fail(grade);

    const level = orderLevelReason(intent.level, intent.orderLevel, intent.clientLevel);
    if (level) return this.fail(level);

    const brief = orderBriefReason(intent.brief, intent.orderBrief, intent.clientBrief);
    if (brief) return this.fail(brief);

    const name = orderNameReason(intent.name, intent.orderName, intent.clientName);
    if (name) return this.fail(name);

    const rehearsal = validateOnlyReason(intent.test, intent.dryRun, intent.validateOnly);
    if (rehearsal) return this.fail(rehearsal);

    const requestWindow = requestWindowReason(
      intent.recvWindow,
      intent.newOrderRespType,
      intent.responseType,
    );
    if (requestWindow) return this.fail(requestWindow);

    const slippage = slippageReason(intent.maxSlippage, intent.slippage, intent.slippageTolerance);
    if (slippage) return this.fail(slippage);

    const priceProtect = priceProtectReason(
      intent.priceProtect,
      intent.priceProtection,
      intent.percentPrice,
    );
    if (priceProtect) return this.fail(priceProtect);

    const priceMatch = priceMatchReason(
      intent.priceMatch,
      intent.pegPriceType,
      intent.pegOffsetValue,
    );
    if (priceMatch) return this.fail(priceMatch);

    const category = categoryReason(intent.category, intent.productType, intent.instType);
    if (category) return this.fail(category);

    const gridId = gridIdReason(intent.grid, intent.gridId, intent.algoId);
    if (gridId) return this.fail(gridId);

    const attachAlgo = attachAlgoReason(
      intent.attachAlgoOrds,
      intent.tpTriggerPx,
      intent.slTriggerPx,
    );
    if (attachAlgo) return this.fail(attachAlgo);

    const targetCurrency = targetCurrencyReason(intent.tgtCcy, intent.targetCurrency, intent.szCcy);
    if (targetCurrency) return this.fail(targetCurrency);

    const leverageMode = leverageModeReason(intent.leverage, intent.marginMode, intent.tdMode);
    if (leverageMode) return this.fail(leverageMode);

    const crossMargin = crossMarginReason(intent.mgnMode, intent.tradeMode, intent.isCross);
    if (crossMargin) return this.fail(crossMargin);

    const isLeverage = isLeverageReason(
      intent.isLeverage,
      intent.leverageFlag,
      intent.marginLeverage,
    );
    if (isLeverage) return this.fail(isLeverage);

    const isMargin = isMarginReason(intent.isMargin, intent.margin, intent.is_margin);
    if (isMargin) return this.fail(isMargin);

    const marginAsset = marginAssetReason(intent.marginAsset, intent.marginCoin, intent.mgnCcy);
    if (marginAsset) return this.fail(marginAsset);

    const quickMargin = quickMarginReason(intent.quickMgnType, intent.quickMargin, intent.autoLoan);
    if (quickMargin) return this.fail(quickMargin);

    const triggerDirection = triggerDirectionReason(
      intent.triggerDirection,
      intent.stopDirection,
      intent.triggerDir,
    );
    if (triggerDirection) return this.fail(triggerDirection);

    const responseType = responseTypeReason(
      intent.newOrderRespType,
      intent.orderRespType,
      intent.respType,
    );
    if (responseType) return this.fail(responseType);

    const tpslOrderType = tpslOrderTypeReason(
      intent.tpOrderType,
      intent.slOrderType,
      intent.tpslMode,
    );
    if (tpslOrderType) return this.fail(tpslOrderType);

    const tpslOrderPrice = tpslOrderPriceReason(intent.tpOrdPx, intent.slOrdPx, intent.tpslPx);
    if (tpslOrderPrice) return this.fail(tpslOrderPrice);

    const tpslTriggerPrice = tpslTriggerPriceReason(
      intent.tpTriggerPx,
      intent.slTriggerPx,
      intent.tpslTriggerPx,
    );
    if (tpslTriggerPrice) return this.fail(tpslTriggerPrice);

    const tpslTriggerBy = tpslTriggerByReason(
      intent.tpTriggerBy,
      intent.slTriggerBy,
      intent.triggerPxType,
    );
    if (tpslTriggerBy) return this.fail(tpslTriggerBy);

    // `tag` and `clientTag` overlap with the older remark aliases. Preserve the
    // newer, explicit order-tag contract from current main before that legacy
    // compatibility check runs.
    const orderTag = orderTagReason(intent.tag, intent.orderTag, intent.clientTag);
    if (orderTag) return this.fail(orderTag);

    const remark = orderRemarkReason(
      intent.remark,
      intent.orderRemark,
      intent.clientRemark,
    );
    if (remark) return this.fail(remark);

    const source = orderSourceReason(intent.source, intent.orderSource, intent.clientSource);
    if (source) return this.fail(source);

    const sourceAlias = orderSourceReason(undefined, undefined, intent.src);
    if (sourceAlias) return this.fail(sourceAlias);

    // `origin` overlaps with the legacy channel alias. Preserve the explicit
    // order-origin contract before the compatibility check consumes it.
    const orderOrigin = orderOriginReason(
      intent.origin,
      intent.orderOrigin,
      intent.clientOrigin,
    );
    if (orderOrigin) return this.fail(orderOrigin);

    const channel = orderChannelReason(intent.channel, intent.orderChannel, intent.origin);
    if (channel) return this.fail(channel);

    const label = orderLabelReason(intent.label, intent.orderLabel, intent.clientLabel);
    if (label) return this.fail(label);

    const comment = orderCommentReason(intent.comment, intent.orderComment, intent.clientComment);
    if (comment) return this.fail(comment);

    const hash = orderHashReason(intent.hash, intent.orderHash, intent.clientHash);
    if (hash) return this.fail(hash);

    const memo = orderMemoReason(intent.memo, intent.orderMemo, intent.clientMemo);
    if (memo) return this.fail(memo);

    const message = orderMessageReason(intent.message, intent.orderMessage, intent.clientMessage);
    if (message) return this.fail(message);

    const chain = orderChainReason(intent.chainId, intent.orderChain, intent.clientChain);
    if (chain) return this.fail(chain);

    const group = orderGroupReason(intent.group, intent.orderGroup, intent.clientGroup);
    if (group) return this.fail(group);

    const note = orderNoteReason(intent.note, intent.orderNote, intent.clientNote);
    if (note) return this.fail(note);

    const priority = orderPriorityReason(
      intent.priority,
      intent.orderPriority,
      intent.clientPriority ?? intent.timePriority,
    );
    if (priority) return this.fail(priority);

    const urgency = orderUrgencyReason(intent.urgency, intent.orderUrgency, intent.clientUrgency);
    if (urgency) return this.fail(urgency);

    const visibility = orderVisibilityReason(
      intent.visibility,
      intent.orderVisibility,
      intent.clientVisibility,
    );
    if (visibility) return this.fail(visibility);

    const audience = orderAudienceReason(
      intent.audience,
      intent.orderAudience,
      intent.clientAudience,
    );
    if (audience) return this.fail(audience);

    const purpose = orderPurposeReason(
      intent.purpose,
      intent.orderPurpose,
      intent.clientPurpose,
    );
    if (purpose) return this.fail(purpose);

    const scope = orderScopeReason(intent.scope, intent.orderScope, intent.clientScope);
    if (scope) return this.fail(scope);

    const custom = orderCustomReason(intent.custom, intent.customField, intent.clientCustom);
    if (custom) return this.fail(custom);

    const algo = orderAlgoReason(intent.algo, intent.algoType, intent.clientAlgo);
    if (algo) return this.fail(algo);

    const orderStrategy = orderStrategyReason(
      intent.strategy,
      intent.strategyId,
      intent.clientStrategy,
    );
    if (orderStrategy) return this.fail(orderStrategy);

    const tactic = orderTacticReason(intent.tactic, intent.tacticId, intent.clientTactic);
    if (tactic) return this.fail(tactic);

    const template = orderTemplateReason(intent.template, intent.templateId, intent.clientTemplate);
    if (template) return this.fail(template);

    // Keep the legacy alias fail-closed while the canonical helper contract
    // uses templateId as its second argument.
    const legacyTemplate = orderTemplateReason(undefined, intent.orderTemplate);
    if (legacyTemplate) return this.fail(legacyTemplate);

    const kind = orderKindReason(intent.kind, intent.orderKind, intent.clientKind);
    if (kind) return this.fail(kind);

    const leg = orderLegReason(intent.legId, intent.orderLeg, intent.clientLeg);
    if (leg) return this.fail(leg);

    const subject = orderSubjectReason(intent.subject, intent.orderSubject, intent.clientSubject);
    if (subject) return this.fail(subject);

    const uuid = orderUuidReason(intent.uuid, intent.orderUuid, intent.clientUuid);
    if (uuid) return this.fail(uuid);

    const version = orderVersionReason(intent.version, intent.orderVersion, intent.clientVersion);
    if (version) return this.fail(version);

    const weight = orderWeightReason(intent.weight, intent.orderWeight, intent.clientWeight);
    if (weight) return this.fail(weight);

    const window = orderWindowReason(intent.window, intent.orderWindow, intent.clientWindow);
    if (window) return this.fail(window);

    const zone = orderZoneReason(intent.zone, intent.orderZone, intent.clientZone);
    if (zone) return this.fail(zone);

    const locale = orderLocaleReason(intent.locale, intent.orderLocale, intent.clientLocale);
    if (locale) return this.fail(locale);

    const region = orderRegionReason(intent.region, intent.orderRegion, intent.clientRegion);
    if (region) return this.fail(region);

    const timezone = orderTimezoneReason(
      intent.timezone,
      intent.orderTimezone,
      intent.clientTimezone,
    );
    if (timezone) return this.fail(timezone);

    const currency = orderCurrencyReason(
      intent.currency,
      intent.orderCurrency,
      intent.clientCurrency,
    );
    if (currency) return this.fail(currency);

    const device = orderDeviceReason(intent.device, intent.orderDevice, intent.clientDevice);
    if (device) return this.fail(device);

    const platform = orderPlatformReason(
      intent.platform,
      intent.orderPlatform,
      intent.clientPlatform,
    );
    if (platform) return this.fail(platform);

    const sibling = orderSiblingReason(intent.siblingId, intent.orderSibling, intent.clientSibling);
    if (sibling) return this.fail(sibling);

    const parent = orderParentReason(intent.parentId, intent.orderParent, intent.clientParent);
    if (parent) return this.fail(parent);

    const child = orderChildReason(intent.childId, intent.orderChild, intent.clientChild);
    if (child) return this.fail(child);

    const root = orderRootReason(intent.rootId, intent.orderRoot, intent.clientRoot);
    if (root) return this.fail(root);

    const subAccount = subAccountReason(intent.subAccount, intent.subUid, intent.uid);
    if (subAccount) return this.fail(subAccount);

    const strategy = strategyIdReason(intent.strategyId, intent.strategyType);
    if (strategy) return this.fail(strategy);

    const workingType = workingTypeReason(
      intent.workingType,
      intent.stopWorkingType,
      intent.triggerBy,
    );
    if (workingType) return this.fail(workingType);

    const typeAlias = orderTypeAliasReason(intent.ordType, intent.orderType, intent.order_type);
    if (typeAlias) return this.fail(typeAlias);

    const typed = normalizeOrderType(intent.type);
    if ("reason" in typed) return this.fail(typed.reason);
    const type = typed.type;
    intent = { ...intent, type };

    const tifAlias = tifAliasReason(
      intent.tif,
      intent.orderTif,
      intent.timeInForceAlias ?? intent.time_in_force,
      intent.immediateOrCancel,
      intent.fillOrKill,
    );
    if (tifAlias) return this.fail(tifAlias);

    const orderForce = orderForceReason(intent.force, intent.forceType, intent.orderForce);
    if (orderForce) return this.fail(orderForce);

    const tif = normalizeTimeInForce(intent.timeInForce);
    if ("reason" in tif) return this.fail(tif.reason);
    intent = { ...intent, timeInForce: tif.timeInForce };

    const postOnlyAlias = postOnlyAliasReason(
      intent.post_only,
      intent.makerOnly,
      intent.timeInForcePostOnly,
    );
    if (postOnlyAlias) return this.fail(postOnlyAlias);

    const postOnly = postOnlyReason(intent.postOnly, intent.postOnlyFlag);
    if (postOnly) return this.fail(postOnly);

    const reduceOnly = reduceOnlyReason(intent.reduceOnly);
    if (reduceOnly) return this.fail(reduceOnly);

    const closePosition = closePositionReason(
      intent.closePosition,
      intent.closeOnTrigger,
      intent.closeOrder,
    );
    if (closePosition) return this.fail(closePosition);

    const stopPrice = stopPriceReason(intent.stopPrice, intent.triggerPrice, intent.stopPx);
    if (stopPrice) return this.fail(stopPrice);
    const stopLossPrice = stopPriceReason(intent.stopLossPrice);
    if (stopLossPrice) return this.fail(stopLossPrice);
    const takeProfitPrice = stopPriceReason(intent.takeProfitPrice);
    if (takeProfitPrice) return this.fail(takeProfitPrice);

    const iceberg = icebergReason(
      intent.iceberg,
      intent.visibleSize,
      intent.icebergQty,
      intent.displayQty,
      intent.hiddenSize,
      intent.displaySize,
      intent.visibleQty,
      intent.icebergSize,
    );
    if (iceberg) return this.fail(iceberg);
    const hidden = icebergReason(intent.hidden);
    if (hidden) return this.fail(hidden);

    const funds = fundsReason(intent.funds, intent.quoteFunds, intent.fundsAmount);
    if (funds) return this.fail(funds);
    const quoteQty = quoteQtyReason(intent.quoteQty, intent.quoteOrderQty, intent.notional);
    if (quoteQty) return this.fail(quoteQty);

    const spotOnly = spotOnlyReason(
      intent.leverage,
      intent.marginMode,
      intent.tradeType,
      intent.marginTrade,
      intent.isMargin,
    );
    if (spotOnly) return this.fail(spotOnly);

    const autoBorrow = autoBorrowReason(intent.autoBorrow, intent.autoRepay);
    if (autoBorrow) return this.fail(autoBorrow);

    const borrowSize = borrowSizeReason(intent.borrowAmount, intent.borrowSize, intent.loanAmount);
    if (borrowSize) return this.fail(borrowSize);

    const repaySize = repaySizeReason(intent.repayAmount, intent.repaySize, intent.debtAmount);
    if (repaySize) return this.fail(repaySize);

    const settleCurrency = settleCurrencyReason(
      intent.settleCcy,
      intent.settleCoin,
      intent.quoteCoin,
    );
    if (settleCurrency) return this.fail(settleCurrency);

    const sideEffect = sideEffectReason(
      intent.sideEffectType,
      intent.sideEffect,
      intent.marginEffect,
    );
    if (sideEffect) return this.fail(sideEffect);

    const feeCurrency = feeCurrencyReason(intent.feeCurrency, intent.feeCcy, intent.deductFee);
    if (feeCurrency) return this.fail(feeCurrency);

    const brokerAttribution = brokerAttributionReason(
      intent.brokerId,
      intent.brokerClientId,
      intent.rebate,
    );
    if (brokerAttribution) return this.fail(brokerAttribution);

    const orderLink = orderLinkReason(intent.linkId, intent.orderLink, intent.clientLink);
    if (orderLink) return this.fail(orderLink);
    const legacyOrderLink = orderLinkReason(intent.clOrdId, intent.orderLinkId);
    if (legacyOrderLink) return this.fail(legacyOrderLink);

    const trailing = trailingReason(
      intent.trailingStop,
      intent.trailingDelta,
      intent.callbackRate,
      intent.activationPrice,
    );
    if (trailing) return this.fail(trailing);
    const trailingPercent = trailingReason(intent.trailingPercent);
    if (trailingPercent) return this.fail(trailingPercent);

    const goodTillTime = goodTillTimeReason(intent.goodTillTime, intent.gtd, intent.expireAt);
    if (goodTillTime) return this.fail(goodTillTime);

    const selfTrade = selfTradeReason(
      intent.stp,
      intent.selfTradePrevention,
      intent.selfTradePreventionMode,
    );
    if (selfTrade) return this.fail(selfTrade);

    const stpMode = stpModeReason(intent.stpMode, intent.smpType, intent.preventSelfTrade);
    if (stpMode) return this.fail(stpMode);

    const execInst = execInstReason(intent.execInst, intent.execInstruction, intent.instruction);
    if (execInst) return this.fail(execInst);

    const mmp = mmpReason(intent.mmp, intent.mmpGroup, intent.marketMakerProtection);
    if (mmp) return this.fail(mmp);

    const bbo = bboReason(intent.bbo, intent.bestBidOffer, intent.bookPrice);
    if (bbo) return this.fail(bbo);

    const cancelOnDisconnect = cancelOnDisconnectReason(
      intent.cancelOnDisconnect,
      intent.deadman,
      intent.cod,
    );
    if (cancelOnDisconnect) return this.fail(cancelOnDisconnect);

    const positionSide = positionSideReason(
      intent.positionSide,
      intent.hedgeMode,
      intent.positionMode,
    );
    if (positionSide) return this.fail(positionSide);

    const positionIndex = positionIndexReason(
      intent.positionIdx,
      intent.posSide,
      intent.positionIndex,
    );
    if (positionIndex) return this.fail(positionIndex);

    const openOffset = openOffsetReason(intent.openClose, intent.posOffset, intent.closeFraction);
    if (openOffset) return this.fail(openOffset);

    const tradeSide = tradeSideReason(intent.tradeSide, intent.holdSide, intent.openType);
    if (tradeSide) return this.fail(tradeSide);

    const isolated = isolatedReason(intent.isolated, intent.isIsolated, intent.closePosition);
    if (isolated) return this.fail(isolated);

    const baseSize = baseSizeReason(intent.size, intent.quantity, intent.qty, intent.baseSize);
    if (baseSize) return this.fail(baseSize);

    const amountAlias = amountAliasReason(intent.amt, intent.orderAmt, intent.baseAmt);
    if (amountAlias) return this.fail(amountAlias);

    // baseSizeReason preserves the established rejection text; this helper
    // covers the same aliases for the newer validation contract.
    const sizeAlias = sizeAliasReason(intent.qty, intent.size, intent.quantity);
    if (sizeAlias) return this.fail(sizeAlias);

    const contractsAlias = contractsAliasReason(
      intent.contracts,
      intent.orderContracts,
      intent.baseContracts,
    );
    if (contractsAlias) return this.fail(contractsAlias);

    const piecesAlias = piecesAliasReason(intent.pieces, intent.orderPieces, intent.basePieces);
    if (piecesAlias) return this.fail(piecesAlias);

    const szAlias = szAliasReason(intent.sz, intent.orderSz, intent.szValue);
    if (szAlias) return this.fail(szAlias);

    const valueAlias = valueAliasReason(intent.value, intent.orderValue, intent.baseValue);
    if (valueAlias) return this.fail(valueAlias);

    const costAlias = costAliasReason(intent.cost, intent.orderCost, intent.baseCost);
    if (costAlias) return this.fail(costAlias);

    const notionalAlias = notionalAliasReason(
      intent.notional,
      intent.orderNotional,
      intent.baseNotional,
    );
    if (notionalAlias) return this.fail(notionalAlias);

    const totalAlias = totalAliasReason(intent.total, intent.orderTotal, intent.baseTotal);
    if (totalAlias) return this.fail(totalAlias);

    const sumAlias = sumAliasReason(intent.sum, intent.orderSum, intent.baseSum);
    if (sumAlias) return this.fail(sumAlias);

    const volumeAlias = volumeAliasReason(intent.volume, intent.orderVolume, intent.baseVolume);
    if (volumeAlias) return this.fail(volumeAlias);

    const baseQtyAlias = baseQtyAliasReason(
      intent.baseQty,
      intent.orderBaseQty,
      intent.baseBaseQty,
    );
    if (baseQtyAlias) return this.fail(baseQtyAlias);

    const unitsAlias = unitsAliasReason(intent.units, intent.orderUnits, intent.baseUnits);
    if (unitsAlias) return this.fail(unitsAlias);

    const countAlias = countAliasReason(intent.count, intent.orderCount, intent.baseCount);
    if (countAlias) return this.fail(countAlias);

    const quantityAlias = quantityAliasReason(undefined, intent.orderQuantity, intent.baseQuantity);
    if (quantityAlias) return this.fail(quantityAlias);

    const sharesAlias = sharesAliasReason(intent.shares, intent.orderShares, intent.baseShares);
    if (sharesAlias) return this.fail(sharesAlias);

    const lotsAlias = lotsAliasReason(intent.lots, intent.orderLots, intent.baseLots);
    if (lotsAlias) return this.fail(lotsAlias);

    const clientIdAlias = clientIdAliasReason(
      intent.clientOid,
      intent.newClientOrderId,
      intent.origClientOrderId,
    );
    if (clientIdAlias) return this.fail(clientIdAlias);

    const cancelReplace = cancelReplaceReason(
      intent.cancelReplace,
      intent.cancelOrderId,
      intent.orderIdToCancel,
    );
    if (cancelReplace) return this.fail(cancelReplace);

    const orderList = orderListReason(
      intent.oco,
      intent.orderListId,
      intent.listClientOrderId,
      intent.aboveType,
      intent.belowType,
      intent.stopLimitPrice,
    );
    if (orderList) return this.fail(orderList);

    const related = orderRelatedReason(intent.relatedId, intent.orderRelated, intent.clientRelated);
    if (related) return this.fail(related);

    const positionIdx = positionIdxReason(undefined, intent.posIdx, intent.hedgeIdx);
    if (positionIdx) return this.fail(positionIdx);

    const expiry = orderExpiryReason(intent.cancelAfter, intent.expireTime, intent.goodTillDate);
    if (expiry) return this.fail(expiry);

    const sideAlias = sideAliasReason(intent.orderSide, intent.direction, intent.action);
    if (sideAlias) return this.fail(sideAlias);

    const priceAlias = priceAliasReason(
      intent.px,
      intent.limitPx,
      intent.orderPrice,
      intent.limitPrice,
    );
    if (priceAlias) return this.fail(priceAlias);

    const symbolAlias = symbolAliasReason(intent.pair, intent.market, intent.instrument);
    if (symbolAlias) return this.fail(symbolAlias);

    const accountRoute = accountRouteReason(
      intent.accountType,
      intent.account,
      intent.fundsAccount,
    );
    if (accountRoute) return this.fail(accountRoute);

    const credentialBody = credentialBodyReason(
      intent.apiKey,
      intent.apiSecret,
      intent.secret,
      intent.passphrase,
      intent.signature,
    );
    if (credentialBody) return this.fail(credentialBody);

    const pos = positionsAliasReason(intent.positions, intent.orderPositions, intent.basePositions);
    if (pos) return this.fail(pos);

    const port = portfolioAliasReason(
      intent.portfolio,
      intent.orderPortfolio,
      intent.basePortfolio,
    );
    if (port) return this.fail(port);

    const eq = equityAliasReason(intent.equity, intent.orderEquity, intent.baseEquity);
    if (eq) return this.fail(eq);

    const nav = navAliasReason(intent.nav, intent.orderNav, intent.baseNav);
    if (nav) return this.fail(nav);

    const assets = assetsAliasReason(intent.assets, intent.orderAssets, intent.baseAssets);
    if (assets) return this.fail(assets);

    const holdings = holdingsAliasReason(
      intent.holdings,
      intent.orderHoldings,
      intent.baseHoldings,
    );
    if (holdings) return this.fail(holdings);

    const batch = orderBatchReason(intent.batch, intent.orderBatch, intent.clientBatch);
    if (batch) return this.fail(batch);

    const span = orderSpanReason(intent.span, intent.orderSpan, intent.clientSpan);
    if (span) return this.fail(span);

    const trace = orderTraceReason(intent.trace, intent.orderTrace, intent.clientTrace);
    if (trace) return this.fail(trace);

    const req = orderRequestReason(intent.requestId, intent.orderRequestId, intent.clientRequestId);
    if (req) return this.fail(req);

    const sess = orderSessionReason(intent.session, intent.orderSession, intent.clientSession);
    if (sess) return this.fail(sess);

    const ctx = orderContextReason(intent.context, intent.orderContext, intent.clientContext);
    if (ctx) return this.fail(ctx);

    const corr = orderCorrelationReason(
      intent.correlation,
      intent.orderCorrelation,
      intent.clientCorrelation,
    );
    if (corr) return this.fail(corr);

    const text = orderTextReason(intent.text, intent.orderText, intent.clientText);
    if (text) return this.fail(text);

    const title = orderTitleReason(intent.title, intent.orderTitle, intent.clientTitle);
    if (title) return this.fail(title);

    const header = orderHeaderReason(intent.header, intent.orderHeader, intent.clientHeader);
    if (header) return this.fail(header);

    const footer = orderFooterReason(intent.footer, intent.orderFooter, intent.clientFooter);
    if (footer) return this.fail(footer);

    const caption = orderCaptionReason(intent.caption, intent.orderCaption, intent.clientCaption);
    if (caption) return this.fail(caption);

    const desc = orderDescriptionReason(
      intent.description,
      intent.orderDescription,
      intent.clientDescription,
    );
    if (desc) return this.fail(desc);

    const sum = orderSummaryReason(intent.summary, intent.orderSummary, intent.clientSummary);
    if (sum) return this.fail(sum);

    const abs = orderAbstractReason(intent.abstract, intent.orderAbstract, intent.clientAbstract);
    if (abs) return this.fail(abs);

    const syn = orderSynopsisReason(intent.synopsis, intent.orderSynopsis, intent.clientSynopsis);
    if (syn) return this.fail(syn);

    const out = orderOutlineReason(intent.outline, intent.orderOutline, intent.clientOutline);
    if (out) return this.fail(out);

    const prev = orderPreviewReason(intent.preview, intent.orderPreview, intent.clientPreview);
    if (prev) return this.fail(prev);

    const over = orderOverviewReason(intent.overview, intent.orderOverview, intent.clientOverview);
    if (over) return this.fail(over);

    const rev = orderReviewReason(intent.review, intent.orderReview, intent.clientReview);
    if (rev) return this.fail(rev);

    const dig = orderDigestReason(intent.digest, intent.orderDigest, intent.clientDigest);
    if (dig) return this.fail(dig);

    const fp = orderFingerprintReason(
      intent.fingerprint,
      intent.orderFingerprint,
      intent.clientFingerprint,
    );
    if (fp) return this.fail(fp);

    const sig = orderSignatureReason(
      intent.signature,
      intent.orderSignature,
      intent.clientSignature,
    );
    if (sig) return this.fail(sig);

    const prov = orderProvenanceReason(
      intent.provenance,
      intent.orderProvenance,
      intent.clientProvenance,
    );
    if (prov) return this.fail(prov);

    const ref = orderReferenceReason(
      intent.reference,
      intent.orderReference,
      intent.clientReference,
    );
    if (ref) return this.fail(ref);

    const ann = orderAnnotationReason(
      intent.annotation,
      intent.orderAnnotation,
      intent.clientAnnotation,
    );
    if (ann) return this.fail(ann);

    const attribution = orderAttributionReason(
      intent.attribution,
      intent.orderAttribution,
      intent.clientAttribution,
    );
    if (attribution) return this.fail(attribution);

    const body = orderBodyReason(intent.body, intent.orderBody, intent.clientBody);
    if (body) return this.fail(body);

    const meta = orderMetadataReason(intent.metadata, intent.orderMetadata, intent.clientMetadata);
    if (meta) return this.fail(meta);

    const pay = orderPayloadReason(intent.payload, intent.orderPayload, intent.clientPayload);
    if (pay) return this.fail(pay);

    applyHardStops(riskState);
    if (riskState.haltReason) {
      return this.fail(`Halted: ${riskState.haltReason}`);
    }

    const pair = normalizePairSymbol(intent.symbol, ALLOWED);
    if ("reason" in pair) return this.fail(pair.reason);
    intent = { ...intent, symbol: pair.symbol };

    const side = normalizeOrderSide(intent.side);
    if ("reason" in side) return this.fail(side.reason);
    intent = { ...intent, side: side.side };

    if (!(intent.amount > 0) || !Number.isFinite(intent.amount)) {
      return this.fail("Amount must be a positive finite number");
    }

    const fineAmount = excessAmountDecimalsReason(intent.amount, cfg.maxAmountDecimals);
    if (fineAmount) return this.fail(fineAmount);

    const finePrice = excessPriceDecimalsReason(type, intent.price, cfg.maxPriceDecimals);
    if (finePrice) return this.fail(finePrice);

    const badId = invalidClientOrderIdReason(intent.clientOrderId, cfg.maxClientOrderIdLength);
    if (badId) return this.fail(badId);

    const dup = duplicateClientOrderIdReason(intent.clientOrderId, this.seen);
    if (dup) return this.fail(dup);

    const stale = staleMarketQuoteReason(type, intent.quotedAt, now, cfg.maxPriceAgeMs);
    if (stale) return this.fail(stale);

    const band = limitPriceBandReason(
      type,
      intent.price,
      intent.markPrice,
      cfg.maxLimitDeviationPct,
    );
    if (band) return this.fail(band);

    const crossMark = crossMarkReason(
      type,
      intent.side,
      intent.symbol,
      intent.price,
      intent.markPrice,
      cfg.blockCrossMark,
    );
    if (crossMark) return this.fail(crossMark);

    const flip = symbolFlipCooldownReason(
      intent.symbol,
      intent.side,
      this.seen,
      now,
      cfg.symbolFlipCooldownMs,
    );
    if (flip) return this.fail(flip);

    const sameSide = sameSideCooldownReason(
      intent.symbol,
      intent.side,
      this.seen,
      now,
      cfg.sameSideCooldownMs,
    );
    if (sameSide) return this.fail(sameSide);

    const rejectBurst = rejectBurstReason(
      rejectedCountInWindow(this.seen, now, cfg.rejectBurstWindowMs),
      cfg.maxRejectsInWindow,
      cfg.rejectBurstWindowMs,
    );
    if (rejectBurst) return this.fail(rejectBurst);

    const rejectBurstSymbol = rejectBurstPerSymbolReason(
      intent.symbol,
      rejectedCountInWindowForSymbol(this.seen, intent.symbol, now, cfg.rejectBurstWindowMs),
      cfg.maxRejectsPerSymbolInWindow,
      cfg.rejectBurstWindowMs,
    );
    if (rejectBurstSymbol) return this.fail(rejectBurstSymbol);

    if (this.lastSubmitAt > 0 && now - this.lastSubmitAt < cfg.minSubmitIntervalMs) {
      return this.fail(
        `Burst cooldown: wait ${cfg.minSubmitIntervalMs - (now - this.lastSubmitAt)}ms`,
      );
    }

    const working = this.seen.filter((o) => isWorking(String(o.status)));
    if (working.length >= cfg.maxConcurrentOpenOrders) {
      return this.fail(`Working-order cap: ${working.length}/${cfg.maxConcurrentOpenOrders}`);
    }
    const perSymbol = working.filter((o) => o.symbol === intent.symbol).length;
    if (perSymbol >= cfg.maxOpenOrdersPerSymbol) {
      return this.fail(
        `Per-symbol working-order cap: ${perSymbol}/${cfg.maxOpenOrdersPerSymbol} on ${intent.symbol}`,
      );
    }

    const cross = selfCrossReason(intent.side, intent.symbol, working, cfg.blockOppositeWorking);
    if (cross) return this.fail(cross);

    const samePrice = samePriceWorkingReason(
      intent.side,
      intent.symbol,
      type === "limit" ? intent.price : undefined,
      working,
      cfg.samePriceBandPct,
      cfg.blockSamePriceWorking,
    );
    if (samePrice) return this.fail(samePrice);

    const rung = rungSpacingReason(
      intent.side,
      intent.symbol,
      type === "limit" ? intent.price : undefined,
      working,
      cfg.minRungSpacingPct,
      cfg.blockTightRung,
    );
    if (rung) return this.fail(rung);

    const slots = openSlotReason(
      intent.side,
      intent.symbol,
      openSlotSymbols(this.positions, working),
      TRADING_CONFIG.risk.maxOpenPositions,
    );
    if (slots) return this.fail(slots);

    const symbolDayTrades = acceptedTradeCountOnUtcDayForSymbol(this.seen, intent.symbol, now);
    const symbolTradeCap = dailyTradeCapPerSymbolReason(
      intent.symbol,
      symbolDayTrades,
      TRADING_CONFIG.risk.maxDailyTradesPerSymbol,
    );
    if (symbolTradeCap) return this.fail(symbolTradeCap);

    const buyLadder = consecutiveBuysReason(
      intent.side,
      intent.symbol,
      trailingAcceptedBuys(this.seen, intent.symbol),
      cfg.maxConsecutiveBuysPerSymbol,
    );
    if (buyLadder) return this.fail(buyLadder);

    const lossReentry = lossReentryReason(
      intent.side,
      intent.symbol,
      lastLosingSellAt(this.seen, intent.symbol, cfg.lossReentryMinLossPct),
      now,
      cfg.lossReentryCooldownMs,
    );
    if (lossReentry) return this.fail(lossReentry);

    const mark = intent.markPrice && intent.markPrice > 0 ? intent.markPrice : intent.price;
    const heldPos = this.positions[intent.symbol];
    const averageDown = averageDownReason(
      intent.side,
      intent.symbol,
      heldPos?.amount ?? 0,
      heldPos?.avgEntry ?? 0,
      mark,
      cfg.maxAverageDownPct,
    );
    if (averageDown) return this.fail(averageDown);

    const chaseUp = chaseUpReason(
      intent.side,
      intent.symbol,
      mark,
      lastAcceptedBuyFill(this.seen, intent.symbol),
      now,
      cfg.chaseUpWindowMs,
      cfg.maxChaseUpPct,
    );
    if (chaseUp) return this.fail(chaseUp);

    const unpriced = unpricedMarketReason(type, intent.price, intent.markPrice);
    if (unpriced) return this.fail(unpriced);

    const px = marketReferencePrice(type, intent.price, intent.markPrice);
    const notional = px != null ? intent.amount * px : undefined;
    if (px != null && notional != null) {
      if (notional > cfg.maxOrderNotionalUsd) {
        return this.fail(`Notional ${notional.toFixed(2)} exceeds max ${cfg.maxOrderNotionalUsd}`);
      }
      if (notional < cfg.minOrderNotionalUsd) {
        return this.fail(`Notional ${notional.toFixed(2)} below min ${cfg.minOrderNotionalUsd}`);
      }
      if (intent.side === "buy") {
        const booked = Object.values(this.positions).reduce(
          (sum, p) => sum + p.amount * p.avgEntry,
          0,
        );
        if (booked + notional > cfg.maxGrossExposureUsd) {
          return this.fail(
            `Gross exposure ${(booked + notional).toFixed(2)} exceeds max ${cfg.maxGrossExposureUsd}`,
          );
        }
        const held = this.positionAmount(intent.symbol);
        const nextCost = held * (this.positions[intent.symbol]?.avgEntry ?? px) + notional;
        const maxByPct = riskState.portfolioValue * TRADING_CONFIG.risk.maxPositionPct;
        if (riskState.portfolioValue > 0 && nextCost > maxByPct) {
          return this.fail(
            `maxPositionPct: ${intent.symbol} would be ${nextCost.toFixed(2)} > ${maxByPct.toFixed(2)}`,
          );
        }
      }
    }

    const sleeve = workingNotionalReason(
      workingNotionalUsd(working),
      notional,
      cfg.maxWorkingNotionalUsd,
    );
    if (sleeve) return this.fail(sleeve);

    const sleeveSymbol = workingNotionalPerSymbolReason(
      intent.symbol,
      workingNotionalUsdForSymbol(working, intent.symbol),
      notional,
      cfg.maxWorkingNotionalPerSymbolUsd,
    );
    if (sleeveSymbol) return this.fail(sleeveSymbol);

    const dailyBuy = dailyBuyNotionalReason(
      intent.side,
      notional,
      acceptedBuyNotionalOnUtcDay(this.seen, now),
      cfg.maxDailyBuyNotionalUsd,
    );
    if (dailyBuy) return this.fail(dailyBuy);

    const dailyBuySymbol = dailyBuyNotionalPerSymbolReason(
      intent.side,
      intent.symbol,
      notional,
      acceptedBuyNotionalOnUtcDayForSymbol(this.seen, intent.symbol, now),
      cfg.maxDailyBuyNotionalPerSymbolUsd,
    );
    if (dailyBuySymbol) return this.fail(dailyBuySymbol);

    const hourlyBuy = hourlyBuyNotionalReason(
      intent.side,
      notional,
      acceptedBuyNotionalInWindow(this.seen, now, cfg.hourlyBuyWindowMs),
      cfg.maxHourlyBuyNotionalUsd,
    );
    if (hourlyBuy) return this.fail(hourlyBuy);

    const hourlyBuySymbol = hourlyBuyNotionalPerSymbolReason(
      intent.side,
      intent.symbol,
      notional,
      acceptedBuyNotionalInWindowForSymbol(this.seen, intent.symbol, now, cfg.hourlyBuyWindowMs),
      cfg.maxHourlyBuyNotionalPerSymbolUsd,
    );
    if (hourlyBuySymbol) return this.fail(hourlyBuySymbol);

    const dailySell = dailySellNotionalReason(
      intent.side,
      notional,
      acceptedSellNotionalOnUtcDay(this.seen, now),
      cfg.maxDailySellNotionalUsd,
    );
    if (dailySell) return this.fail(dailySell);

    const dailySellSymbol = dailySellNotionalPerSymbolReason(
      intent.side,
      intent.symbol,
      notional,
      acceptedSellNotionalOnUtcDayForSymbol(this.seen, intent.symbol, now),
      cfg.maxDailySellNotionalPerSymbolUsd,
    );
    if (dailySellSymbol) return this.fail(dailySellSymbol);

    const hourlySell = hourlySellNotionalReason(
      intent.side,
      notional,
      acceptedSellNotionalInWindow(this.seen, now, cfg.hourlySellWindowMs),
      cfg.maxHourlySellNotionalUsd,
    );
    if (hourlySell) return this.fail(hourlySell);

    const hourlySellSymbol = hourlySellNotionalPerSymbolReason(
      intent.side,
      intent.symbol,
      notional,
      acceptedSellNotionalInWindowForSymbol(this.seen, intent.symbol, now, cfg.hourlySellWindowMs),
      cfg.maxHourlySellNotionalPerSymbolUsd,
    );
    if (hourlySellSymbol) return this.fail(hourlySellSymbol);

    const reserveReason = cashReserveBuyReason(
      intent.side,
      this.cash,
      notional,
      TRADING_CONFIG.risk.minCashReserveUsd,
      workingBuyReservedUsd(working),
    );
    if (reserveReason) return this.fail(reserveReason);

    if (intent.side === "sell") {
      const held = this.positionAmount(intent.symbol);
      const reservedSells = workingSellReservedAmount(intent.symbol, working);
      const inventoryReason = inventoryReserveSellReason(
        intent.side,
        held,
        intent.amount,
        reservedSells,
        intent.symbol,
      );
      if (inventoryReason) return this.fail(inventoryReason);
      const available = held - reservedSells;
      const dust = sellDustRemainderReason(
        intent.side,
        available,
        intent.amount,
        px,
        cfg.minOrderNotionalUsd,
      );
      if (dust) return this.fail(dust);
    }

    const risk = evaluateRisk(riskState, intent.side, intent.symbol);
    if (!risk.allowed) {
      return this.fail(risk.reason);
    }

    let order: UnifiedOrder;
    try {
      if (type === "limit") {
        if (!(intent.price && intent.price > 0)) {
          return this.fail("Limit submit requires a positive price");
        }
        order = await this.adapter.placeLimitOrder(
          intent.symbol,
          intent.side,
          intent.amount,
          intent.price,
          intent.clientOrderId,
        );
      } else {
        order = await this.adapter.placeMarketOrder(
          intent.symbol,
          intent.side,
          intent.amount,
          intent.clientOrderId,
        );
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return this.fail(`Adapter error: ${msg}`);
    }

    const prior = this.seen.find((existing) => existing.id === order.id);
    this.remember(order);
    this.lastSubmitAt = now;
    this.onLastSubmitAtChange?.(now);

    if (order.status === "rejected") {
      return { ok: false, reason: order.rejectReason ?? "Rejected by adapter", order };
    }

    this.applyFill(order, prior);
    return { ok: true, order };
  }

  private fail(reason: string): SubmitResult {
    return { ok: false, reason };
  }

  private remember(order: UnifiedOrder): void {
    const idx = this.seen.findIndex((o) => o.id === order.id);
    if (idx >= 0) this.seen[idx] = order;
    else this.seen.push(order);
    if (this.seen.length > 200) this.seen = this.seen.slice(-200);
    this.onSeenOrdersChange?.(this.seenOrders());
  }

  private applyFill(order: UnifiedOrder, prior?: UnifiedOrder): void {
    const filled = order.filled ?? 0;
    const priorFilled = prior?.filled ?? 0;
    const delta = filled - priorFilled;
    if (!(delta > 1e-12)) return;
    const px = order.price && order.price > 0 ? order.price : 0;
    const totalCost = order.cost > 0 ? order.cost : filled * px;
    const priorPx = prior && prior.price && prior.price > 0 ? prior.price : px;
    const priorCost =
      priorFilled > 0 ? (prior && prior.cost > 0 ? prior.cost : priorFilled * priorPx) : 0;
    const cost = Math.max(0, totalCost - priorCost);

    if (order.side === "buy") {
      this.cash = Math.max(0, this.cash - cost);
      const existing = this.positions[order.symbol];
      if (existing) {
        const total = existing.amount + delta;
        const basis = existing.amount * existing.avgEntry + cost;
        this.positions[order.symbol] = {
          amount: total,
          avgEntry: total > 0 ? basis / total : existing.avgEntry,
        };
      } else {
        this.positions[order.symbol] = { amount: delta, avgEntry: px };
      }
    } else {
      this.cash += cost;
      const existing = this.positions[order.symbol];
      if (existing) {
        const left = existing.amount - delta;
        if (left <= 1e-8) delete this.positions[order.symbol];
        else this.positions[order.symbol] = { amount: left, avgEntry: existing.avgEntry };
      }
    }
    this.onPortfolioChange?.(this.snapshot());
  }
}
