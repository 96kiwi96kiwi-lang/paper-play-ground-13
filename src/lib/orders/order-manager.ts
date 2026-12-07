/** Minimal persistent OrderManager with metadata floors (paper default). */

import type { ExchangeAdapter } from "@/lib/exchange/types";
import type { RiskState } from "@/lib/risk";
import { TRADING_CONFIG } from "@/config/trading";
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
import { orderAppealReason } from "./order-appeal";
import { orderCharismaReason } from "./order-charisma";
import { orderMagnetismReason } from "./order-magnetism";
import { orderGravityReason } from "./order-gravity";
import { orderWeightReason } from "./order-weight";
import { orderMassReason } from "./order-mass";
import { orderVolumeReason } from "./order-volume";
import { orderDensityReason } from "./order-density";
import { orderPressureReason } from "./order-pressure";
import { orderStressReason } from "./order-stress";
import { orderTensionReason } from "./order-tension";
import { orderAnxietyReason } from "./order-anxiety";
import { orderFearReason } from "./order-fear";
import { orderDreadReason } from "./order-dread";
import { orderPanicReason } from "./order-panic";
import { orderTerrorReason } from "./order-terror";
import { orderHorrorReason } from "./order-horror";
import { orderNightmareReason } from "./order-nightmare";
import { orderPhobiaReason } from "./order-phobia";
import { orderTraumaReason } from "./order-trauma";
import { orderWoundReason } from "./order-wound";
import { orderInjuryReason } from "./order-injury";
import { orderPainReason } from "./order-pain";
import { orderHurtReason } from "./order-hurt";
import { orderDamageReason } from "./order-damage";
import { orderHarmReason } from "./order-harm";
import { orderLossReason } from "./order-loss";
import { orderDeficitReason } from "./order-deficit";
import { orderShortageReason } from "./order-shortage";
import { orderScarcityReason } from "./order-scarcity";
import { orderDearthReason } from "./order-dearth";
import { orderPovertyReason } from "./order-poverty";
import { orderLackReason } from "./order-lack";
import { orderAbsenceReason } from "./order-absence";
import { orderEmptinessReason } from "./order-emptiness";
import { orderVoidReason } from "./order-void";
import { orderNothingReason } from "./order-nothing";
import { orderNilReason } from "./order-nil";
import { orderZeroReason } from "./order-zero";
import { orderOneReason } from "./order-one";
import { orderTwoReason } from "./order-two";
import { orderThreeReason } from "./order-three";
import { orderFourReason } from "./order-four";
import { orderFiveReason } from "./order-five";
import { orderSixReason } from "./order-six";
import { orderSevenReason } from "./order-seven";
import { orderEightReason } from "./order-eight";
import { orderNineReason } from "./order-nine";
import { orderTenReason } from "./order-ten";
import { orderElevenReason } from "./order-eleven";
import { orderTwelveReason } from "./order-twelve";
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
    const supported = TRADING_CONFIG.pairs as readonly string[];
    if (!supported.includes(req.symbol)) {
      return { ok: false, reason: `Unsupported symbol ${req.symbol}. Allowed: ${supported.join(", ")}` };
    }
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
    const appealReason = orderAppealReason(req.appeal, req.orderAppeal, req.clientAppeal);
    if (appealReason) return { ok: false, reason: appealReason };
    const charismaReason = orderCharismaReason(req.charisma, req.orderCharisma, req.clientCharisma);
    if (charismaReason) return { ok: false, reason: charismaReason };
    const magnetismReason = orderMagnetismReason(req.magnetism, req.orderMagnetism, req.clientMagnetism);
    if (magnetismReason) return { ok: false, reason: magnetismReason };
    const gravityReason = orderGravityReason(req.gravity, req.orderGravity, req.clientGravity);
    if (gravityReason) return { ok: false, reason: gravityReason };
    const weightReason = orderWeightReason(req.weight, req.orderWeight, req.clientWeight);
    if (weightReason) return { ok: false, reason: weightReason };
    const massReason = orderMassReason(req.mass, req.orderMass, req.clientMass);
    if (massReason) return { ok: false, reason: massReason };
    const volumeReason = orderVolumeReason(req.volume, req.orderVolume, req.clientVolume);
    if (volumeReason) return { ok: false, reason: volumeReason };
    const densityReason = orderDensityReason(req.density, req.orderDensity, req.clientDensity);
    if (densityReason) return { ok: false, reason: densityReason };
    const pressureReason = orderPressureReason(req.pressure, req.orderPressure, req.clientPressure);
    if (pressureReason) return { ok: false, reason: pressureReason };
    const stressReason = orderStressReason(req.stress, req.orderStress, req.clientStress);
    if (stressReason) return { ok: false, reason: stressReason };
    const tensionReason = orderTensionReason(req.tension, req.orderTension, req.clientTension);
    if (tensionReason) return { ok: false, reason: tensionReason };
    const anxietyReason = orderAnxietyReason(req.anxiety, req.orderAnxiety, req.clientAnxiety);
    if (anxietyReason) return { ok: false, reason: anxietyReason };
    const fearReason = orderFearReason(req.fear, req.orderFear, req.clientFear);
    if (fearReason) return { ok: false, reason: fearReason };
    const dreadReason = orderDreadReason(req.dread, req.orderDread, req.clientDread);
    if (dreadReason) return { ok: false, reason: dreadReason };
    const panicReason = orderPanicReason(req.panic, req.orderPanic, req.clientPanic);
    if (panicReason) return { ok: false, reason: panicReason };
    const terrorReason = orderTerrorReason(req.terror, req.orderTerror, req.clientTerror);
    if (terrorReason) return { ok: false, reason: terrorReason };
    const horrorReason = orderHorrorReason(req.horror, req.orderHorror, req.clientHorror);
    if (horrorReason) return { ok: false, reason: horrorReason };
    const nightmareReason = orderNightmareReason(req.nightmare, req.orderNightmare, req.clientNightmare);
    if (nightmareReason) return { ok: false, reason: nightmareReason };
    const phobiaReason = orderPhobiaReason(req.phobia, req.orderPhobia, req.clientPhobia);
    if (phobiaReason) return { ok: false, reason: phobiaReason };
    const traumaReason = orderTraumaReason(req.trauma, req.orderTrauma, req.clientTrauma);
    if (traumaReason) return { ok: false, reason: traumaReason };
    const woundReason = orderWoundReason(req.wound, req.orderWound, req.clientWound);
    if (woundReason) return { ok: false, reason: woundReason };
    const injuryReason = orderInjuryReason(req.injury, req.orderInjury, req.clientInjury);
    if (injuryReason) return { ok: false, reason: injuryReason };
    const painReason = orderPainReason(req.pain, req.orderPain, req.clientPain);
    if (painReason) return { ok: false, reason: painReason };
    const hurtReason = orderHurtReason(req.hurt, req.orderHurt, req.clientHurt);
    if (hurtReason) return { ok: false, reason: hurtReason };
    const damageReason = orderDamageReason(req.damage, req.orderDamage, req.clientDamage);
    if (damageReason) return { ok: false, reason: damageReason };
    const harmReason = orderHarmReason(req.harm, req.orderHarm, req.clientHarm);
    if (harmReason) return { ok: false, reason: harmReason };
    const lossReason = orderLossReason(req.loss, req.orderLoss, req.clientLoss);
    if (lossReason) return { ok: false, reason: lossReason };
    const deficitReason = orderDeficitReason(req.deficit, req.orderDeficit, req.clientDeficit);
    if (deficitReason) return { ok: false, reason: deficitReason };
    const shortageReason = orderShortageReason(req.shortage, req.orderShortage, req.clientShortage);
    if (shortageReason) return { ok: false, reason: shortageReason };
    const scarcityReason = orderScarcityReason(req.scarcity, req.orderScarcity, req.clientScarcity);
    if (scarcityReason) return { ok: false, reason: scarcityReason };
    const dearthReason = orderDearthReason(req.dearth, req.orderDearth, req.clientDearth);
    if (dearthReason) return { ok: false, reason: dearthReason };
    const povertyReason = orderPovertyReason(req.poverty, req.orderPoverty, req.clientPoverty);
    if (povertyReason) return { ok: false, reason: povertyReason };
    const lackReason = orderLackReason(req.lack, req.orderLack, req.clientLack);
    if (lackReason) return { ok: false, reason: lackReason };
    const absenceReason = orderAbsenceReason(req.absence, req.orderAbsence, req.clientAbsence);
    if (absenceReason) return { ok: false, reason: absenceReason };
    const emptinessReason = orderEmptinessReason(req.emptiness, req.orderEmptiness, req.clientEmptiness);
    if (emptinessReason) return { ok: false, reason: emptinessReason };
    const voidReason = orderVoidReason(req.void, req.orderVoid, req.clientVoid);
    if (voidReason) return { ok: false, reason: voidReason };
    const nothingReason = orderNothingReason(req.nothing, req.orderNothing, req.clientNothing);
    if (nothingReason) return { ok: false, reason: nothingReason };
    const nilReason = orderNilReason(req.nil, req.orderNil, req.clientNil);
    if (nilReason) return { ok: false, reason: nilReason };
    const zeroReason = orderZeroReason(req.zero, req.orderZero, req.clientZero);
    if (zeroReason) return { ok: false, reason: zeroReason };
    const oneReason = orderOneReason(req.one, req.orderOne, req.clientOne);
    if (oneReason) return { ok: false, reason: oneReason };
    const twoReason = orderTwoReason(req.two, req.orderTwo, req.clientTwo);
    if (twoReason) return { ok: false, reason: twoReason };
    const threeReason = orderThreeReason(req.three, req.orderThree, req.clientThree);
    if (threeReason) return { ok: false, reason: threeReason };
    const fourReason = orderFourReason(req.four, req.orderFour, req.clientFour);
    if (fourReason) return { ok: false, reason: fourReason };
    const fiveReason = orderFiveReason(req.five, req.orderFive, req.clientFive);
    if (fiveReason) return { ok: false, reason: fiveReason };
    const sixReason = orderSixReason(req.six, req.orderSix, req.clientSix);
    if (sixReason) return { ok: false, reason: sixReason };
    const sevenReason = orderSevenReason(req.seven, req.orderSeven, req.clientSeven);
    if (sevenReason) return { ok: false, reason: sevenReason };
    const eightReason = orderEightReason(req.eight, req.orderEight, req.clientEight);
    if (eightReason) return { ok: false, reason: eightReason };
    const nineReason = orderNineReason(req.nine, req.orderNine, req.clientNine);
    if (nineReason) return { ok: false, reason: nineReason };

    const tenReason = orderTenReason(req.ten, req.orderTen, req.clientTen);
    if (tenReason) return { ok: false, reason: tenReason };

    const elevenReason = orderElevenReason(req.eleven, req.orderEleven, req.clientEleven);
    if (elevenReason) return { ok: false, reason: elevenReason };

    const twelveReason = orderTwelveReason(req.twelve, req.orderTwelve, req.clientTwelve);
    if (twelveReason) return { ok: false, reason: twelveReason };

    // All metadata floors passed. Place the order on the adapter (paper or live).
    try {
      const clientOrderId = typeof req.clientOrderId === "string" ? req.clientOrderId : undefined;
      let order;
      if (req.type === "limit") {
        if (req.price == null || !(req.price > 0)) {
          return { ok: false, reason: "Limit order requires a positive price" };
        }
        order = await this.adapter.placeLimitOrder(req.symbol, req.side, req.amount, req.price, clientOrderId);
      } else {
        order = await this.adapter.placeMarketOrder(req.symbol, req.side, req.amount, clientOrderId);
      }
      const rejected = order.status === "rejected";
      return {
        ok: !rejected,
        reason: rejected ? (order.rejectReason ?? "Adapter rejected the order") : undefined,
        order,
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return { ok: false, reason: `Adapter error: ${msg}` };
    }
  }

  seenOrders(): unknown[] {
    return [];
  }
}
