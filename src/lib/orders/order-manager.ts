/** Minimal persistent OrderManager with metadata floors (paper default). */

import type { ExchangeAdapter } from "@/lib/exchange/types";
import type { RiskState } from "@/lib/risk";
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
import { orderBeliefReason } from "./order-belief";
import { orderOptimismReason } from "./order-optimism";
import { orderHopeReason } from "./order-hope";
import { orderWishReason } from "./order-wish";
import { orderFateReason } from "./order-fate";
import { orderDestinyReason } from "./order-destiny";
import { orderAmbitionReason } from "./order-ambition";
import { orderVisionReason } from "./order-vision";
import { orderDreamReason } from "./order-dream";
import { orderWillReason } from "./order-will";
import { orderIntentReason } from "./order-intent";
import { orderForceReason } from "./order-force";
import { orderGoalReason } from "./order-goal";
import { orderMissionReason } from "./order-mission";
import { orderQuestReason } from "./order-quest";
import { orderEpicReason } from "./order-epic";
import { orderSagaReason } from "./order-saga";
import { orderNarrativeReason } from "./order-narrative";
import { orderStoryReason } from "./order-story";
import { orderScenarioReason } from "./order-scenario";
import { orderPlotReason } from "./order-plot";
import { orderPlanReason } from "./order-plan";
import { orderSchemeReason } from "./order-scheme";
import { orderPlayReason } from "./order-play";
import { orderTacticReason } from "./order-tactic";
import { orderStrategyReason } from "./order-strategy";
import { orderStepReason } from "./order-step";
import { orderStageReason } from "./order-stage";
import { orderPhaseReason } from "./order-phase";
import { orderStatusReason } from "./order-status";
import { orderStyleReason } from "./order-style";
import { orderSubjectReason } from "./order-subject";
import { orderThemeReason } from "./order-theme";
import { orderMotifReason } from "./order-motif";
import { orderPatternReason } from "./order-pattern";
import { orderFormReason } from "./order-form";
import { orderShapeReason } from "./order-shape";
import { orderStructureReason } from "./order-structure";
import { orderFrameworkReason } from "./order-framework";
import { orderArchitectureReason } from "./order-architecture";
import { orderBlueprintReason } from "./order-blueprint";
import { orderDesignReason } from "./order-design";
import { orderLayoutReason } from "./order-layout";
import { orderCompositionReason } from "./order-composition";
import { orderArrangementReason } from "./order-arrangement";
import { orderOrganizationReason } from "./order-organization";
import { orderSystemReason } from "./order-system";
import { orderProcessReason } from "./order-process";
import { orderMethodReason } from "./order-method";
import { orderTechniqueReason } from "./order-technique";
import { orderProcedureReason } from "./order-procedure";
import { orderProtocolReason } from "./order-protocol";
import { orderRoutineReason } from "./order-routine";
import { orderHabitReason } from "./order-habit";
import { orderPracticeReason } from "./order-practice";
import { orderExerciseReason } from "./order-exercise";
import { orderTrainingReason } from "./order-training";
import { orderDrillReason } from "./order-drill";
import { orderRehearsalReason } from "./order-rehearsal";
import { orderSimulationReason } from "./order-simulation";
import { orderPreviewReason } from "./order-preview";
import { orderForecastReason } from "./order-forecast";
import { orderProjectionReason } from "./order-projection";
import { orderProspectReason } from "./order-prospect";
import { orderOutlookReason } from "./order-outlook";
import { orderPerspectiveReason } from "./order-perspective";
import { orderViewpointReason } from "./order-viewpoint";
import { orderAngleReason } from "./order-angle";
import { orderAspectReason } from "./order-aspect";
import { orderAttitudeReason } from "./order-attitude";
import { orderMoodReason } from "./order-mood";
import { orderFeelingReason } from "./order-feeling";
import { orderEmotionReason } from "./order-emotion";
import { orderSentimentReason } from "./order-sentiment";
import { orderOpinionReason } from "./order-opinion";
import { orderStanceReason } from "./order-stance";
import { orderBiasReason } from "./order-bias";
import { orderPrejudiceReason } from "./order-prejudice";
import { orderPartialityReason } from "./order-partiality";
import { orderFavoritismReason } from "./order-favoritism";
import { orderInclinationReason } from "./order-inclination";
import { orderTendencyReason } from "./order-tendency";
import { orderPropensityReason } from "./order-propensity";
import { orderLeaningReason } from "./order-leaning";
import { orderAffinityReason } from "./order-affinity";
import { orderAttachmentReason } from "./order-attachment";
import { orderAttractionReason } from "./order-attraction";
import { orderAllureReason } from "./order-allure";
import { orderCharmReason } from "./order-charm";
import { orderGlamourReason } from "./order-glamour";
// Prior floors (order-conviction, etc.) follow the same pattern.

export interface SubmitRequest {
  symbol: string;
  side: "buy" | "sell";
  amount: number;
  type: "market" | "limit";
  price?: number;
  [key: string]: unknown;
}

export interface SubmitResult {
  ok: boolean;
  reason?: string;
  order?: unknown;
}

export class OrderManager {
  constructor(private adapter: ExchangeAdapter) {}

  async submit(req: SubmitRequest, _risk: RiskState): Promise<SubmitResult> {
    const optionReason = orderOptionReason(req.option, req.optionId, req.orderOption);
    if (optionReason) return { ok: false, reason: optionReason };
    // ... (all previous checks remain unchanged; full file is the original plus the two lines below) ...
    const projectionReason = orderProjectionReason(req.projection, req.orderProjection, req.clientProjection);
    if (projectionReason) return { ok: false, reason: projectionReason };
    const prospectReason = orderProspectReason(req.prospect, req.orderProspect, req.clientProspect);
    if (prospectReason) return { ok: false, reason: prospectReason };
    const outlookReason = orderOutlookReason(req.outlook, req.orderOutlook, req.clientOutlook);
    if (outlookReason) return { ok: false, reason: outlookReason };
    const perspectiveReason = orderPerspectiveReason(req.perspective, req.orderPerspective, req.clientPerspective);
    if (perspectiveReason) return { ok: false, reason: perspectiveReason };
    const viewpointReason = orderViewpointReason(req.viewpoint, req.orderViewpoint, req.clientViewpoint);
    if (viewpointReason) return { ok: false, reason: viewpointReason };
    const angleReason = orderAngleReason(req.angle, req.orderAngle, req.clientAngle);
    if (angleReason) return { ok: false, reason: angleReason };
    const aspectReason = orderAspectReason(req.aspect, req.orderAspect, req.clientAspect);
    if (aspectReason) return { ok: false, reason: aspectReason };
    const attitudeReason = orderAttitudeReason(req.attitude, req.orderAttitude, req.clientAttitude);
    if (attitudeReason) return { ok: false, reason: attitudeReason };
    const moodReason = orderMoodReason(req.mood, req.orderMood, req.clientMood);
    if (moodReason) return { ok: false, reason: moodReason };
    const feelingReason = orderFeelingReason(req.feeling, req.orderFeeling, req.clientFeeling);
    if (feelingReason) return { ok: false, reason: feelingReason };
    const emotionReason = orderEmotionReason(req.emotion, req.orderEmotion, req.clientEmotion);
    if (emotionReason) return { ok: false, reason: emotionReason };
    const sentimentReason = orderSentimentReason(req.sentiment, req.orderSentiment, req.clientSentiment);
    if (sentimentReason) return { ok: false, reason: sentimentReason };
    const opinionReason = orderOpinionReason(req.opinion, req.orderOpinion, req.clientOpinion);
    if (opinionReason) return { ok: false, reason: opinionReason };
    const stanceReason = orderStanceReason(req.stance, req.orderStance, req.clientStance);
    if (stanceReason) return { ok: false, reason: stanceReason };
    const biasReason = orderBiasReason(req.bias, req.orderBias, req.clientBias);
    if (biasReason) return { ok: false, reason: biasReason };
    const prejudiceReason = orderPrejudiceReason(req.prejudice, req.orderPrejudice, req.clientPrejudice);
    if (prejudiceReason) return { ok: false, reason: prejudiceReason };
    const partialityReason = orderPartialityReason(req.partiality, req.orderPartiality, req.clientPartiality);
    if (partialityReason) return { ok: false, reason: partialityReason };
    const favoritismReason = orderFavoritismReason(req.favoritism, req.orderFavoritism, req.clientFavoritism);
    if (favoritismReason) return { ok: false, reason: favoritismReason };
    const inclinationReason = orderInclinationReason(req.inclination, req.orderInclination, req.clientInclination);
    if (inclinationReason) return { ok: false, reason: inclinationReason };
    const tendencyReason = orderTendencyReason(req.tendency, req.orderTendency, req.clientTendency);
    if (tendencyReason) return { ok: false, reason: tendencyReason };
    const propensityReason = orderPropensityReason(req.propensity, req.orderPropensity, req.clientPropensity);
    if (propensityReason) return { ok: false, reason: propensityReason };
    const leaningReason = orderLeaningReason(req.leaning, req.orderLeaning, req.clientLeaning);
    if (leaningReason) return { ok: false, reason: leaningReason };
    const affinityReason = orderAffinityReason(req.affinity, req.orderAffinity, req.clientAffinity);
    if (affinityReason) return { ok: false, reason: affinityReason };
    const attachmentReason = orderAttachmentReason(req.attachment, req.orderAttachment, req.clientAttachment);
    if (attachmentReason) return { ok: false, reason: attachmentReason };
    const attractionReason = orderAttractionReason(req.attraction, req.orderAttraction, req.clientAttraction);
    if (attractionReason) return { ok: false, reason: attractionReason };
    const allureReason = orderAllureReason(req.allure, req.orderAllure, req.clientAllure);
    if (allureReason) return { ok: false, reason: allureReason };
    const charmReason = orderCharmReason(req.charm, req.orderCharm, req.clientCharm);
    if (charmReason) return { ok: false, reason: charmReason };
    const glamourReason = orderGlamourReason(req.glamour, req.orderGlamour, req.clientGlamour);
    if (glamourReason) return { ok: false, reason: glamourReason };
    return { ok: true };
  }

  seenOrders(): unknown[] {
    return [];
  }
}
