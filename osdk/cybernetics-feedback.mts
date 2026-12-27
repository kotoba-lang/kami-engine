import { createHash } from "node:crypto";
import type { ExecutionMode, GovernanceStatus } from "./constants.mts";

export const CYBERNETICS_FEEDBACK_SCHEMA = "awai.cybernetics-feedback.v1" as const;
export const CYBERNETICS_FEEDBACK_SCOPE = "codex:KOTOBA-1101" as const;
export const CYBERNETICS_FEEDBACK_POLICY_SCOPE = "codex:JUN-1876" as const;
export const CYBERNETICS_FEEDBACK_VERSION = "2026-12-27.1" as const;
export const CYBERNETICS_FEEDBACK_MAX_OBSERVATION_AGE_MS = 30 * 60 * 1000;
export const CYBERNETICS_FEEDBACK_MAX_STARTS_WHEN_HELD = 0 as const;
export const CYBERNETICS_FEEDBACK_STABILITY_PRODUCT_LIMIT = 1.0 as const;

export const VSM_LAYERS = [
  "S1-3-operational",
  "S4-policy-design",
  "S5-owner-gate",
] as const;

export const FORBIDDEN_WELLBECOMING_FIELD_TOKENS = [
  "population-",
  "cohort-",
  "peer-",
  "norm",
  "percentile",
  "rank",
  "ranking",
  "leaderboard",
  "health-score",
] as const;

export type MeasurementState = "measured" | "unmeasured";
export type LoopPolarity = "balancing" | "reinforcing" | "non-balancing" | "unknown";
export type StabilityStatus = "stable" | "unverified" | "unstable-sign" | "oscillation-risk";
export type VarietyStatus = "sufficient" | "insufficient-variety" | "unverified";
export type VsmLayer = (typeof VSM_LAYERS)[number];
export type RewardGovernanceStatus = "keep-baseline" | "adopt-trial" | "revert-baseline";
export type WellbecomingBoundaryStatus = "not-applicable" | "compliant" | "violated";
export type CyberneticsDecision =
  | "propose-adjust"
  | "no-op-deadband"
  | "hold"
  | "revert-baseline"
  | "fail-closed-block";

export interface RewardGovernanceInput {
  readonly trialActive: boolean;
  readonly independentVerifierSigned?: boolean | null;
  readonly comparableWeeksMeasured?: boolean | null;
  readonly regressionDetected?: boolean | null;
  readonly postTrialDeclineDetected?: boolean | null;
  readonly selfScoredOrCriteriaAltered?: boolean | null;
}

export interface WellbecomingSlowdownInput {
  readonly appliesToHumanWellbecoming: boolean;
  readonly optIn?: boolean | null;
  readonly nonComparative?: boolean | null;
  readonly nonPunitive?: boolean | null;
  readonly storesRawOffDevice?: boolean | null;
  readonly usesPopulationRanking?: boolean | null;
  readonly coupledToRewardOrCredit?: boolean | null;
  readonly fieldNames?: readonly string[];
}

export interface CyberneticsFeedbackInput {
  readonly evaluationId: string;
  readonly initiativeScope: string;
  readonly loopId: string;
  readonly contractId?: string;
  readonly vsmLayer: VsmLayer;
  readonly actorLayer?: VsmLayer;
  readonly observedAt: string;
  readonly hold: boolean;
  readonly crtChanged: boolean;
  readonly requiresOwner: boolean;
  readonly clearsValidFourTreeRecords?: boolean;
  readonly secretsLogged?: boolean;
  readonly mutatesPort8788?: boolean;
  readonly ownedOrgScope?: boolean;
  readonly target?: number | null;
  readonly measured?: number | null;
  readonly delaySteps?: number | null;
  readonly loopGain?: number | null;
  readonly polarity?: LoopPolarity;
  readonly currentWipOrRate: number;
  readonly minWipOrRate?: number;
  readonly maxWipOrRate: number;
  readonly deadband: number;
  readonly dampingFactor: number;
  readonly maxStepDelta: number;
  readonly hysteresisBand?: number;
  readonly priorActuating?: boolean;
  readonly controllerActions?: number | null;
  readonly disturbanceClasses?: number | null;
  readonly rewardGovernance?: RewardGovernanceInput;
  readonly wellbecomingSlowdown?: WellbecomingSlowdownInput;
}

export interface CyberneticsFeedbackResult {
  readonly schema: typeof CYBERNETICS_FEEDBACK_SCHEMA;
  readonly scope: typeof CYBERNETICS_FEEDBACK_SCOPE;
  readonly policyScope: typeof CYBERNETICS_FEEDBACK_POLICY_SCOPE;
  readonly version: typeof CYBERNETICS_FEEDBACK_VERSION;
  readonly evaluationId: string;
  readonly initiativeScope: string;
  readonly loopId: string;
  readonly vsmLayer: VsmLayer;
  readonly actorLayer: VsmLayer;
  readonly decision: CyberneticsDecision;
  readonly measurements: {
    readonly target: MeasurementState;
    readonly measured: MeasurementState;
    readonly delaySteps: MeasurementState;
    readonly loopGain: MeasurementState;
  };
  readonly unmeasuredFields: string[];
  readonly target: number | "unmeasured";
  readonly measured: number | "unmeasured";
  readonly delaySteps: number | "unmeasured";
  readonly loopGain: number | "unmeasured";
  readonly error: number | "unmeasured";
  readonly stabilityStatus: StabilityStatus;
  readonly stabilityProduct: number | "unmeasured";
  readonly varietyStatus: VarietyStatus;
  readonly rewardGovernanceStatus: RewardGovernanceStatus;
  readonly revertedToBaseline: boolean;
  readonly wellbecomingBoundaryStatus: WellbecomingBoundaryStatus;
  readonly proposedDelta: number;
  readonly proposedWipOrRate: number | null;
  readonly maxStartsProposal: number;
  readonly nextActuating: boolean;
  readonly requiresOwner: boolean;
  readonly preserveValidTrees: true;
  readonly reasons: string[];
  readonly inputsDigest: string;
  readonly evaluatedAt: string;
  readonly authority: "proposal-only";
  readonly proposalOnly: true;
  readonly grantsAuthority: false;
  readonly dataEqualsAuthority: false;
  readonly maxStartsWhenHeld: typeof CYBERNETICS_FEEDBACK_MAX_STARTS_WHEN_HELD;
}

export interface CyberneticsEvaluationActionParamsOptions {
  readonly executionMode?: ExecutionMode;
  readonly governanceStatus?: GovernanceStatus;
  readonly createdAt?: string;
  readonly contractId?: string;
  readonly validationDigest?: string;
}

const ISO_WITH_TZ_RE =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})$/;

function round4(value: number): number {
  const rounded = Math.round(value * 10_000) / 10_000;
  return rounded === 0 ? 0 : rounded;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isNonNegInt(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function isVsmLayer(value: unknown): value is VsmLayer {
  return typeof value === "string" && (VSM_LAYERS as readonly string[]).includes(value);
}

function encodeNumberForDigest(value: unknown): unknown {
  if (value === undefined) return "unmeasured:missing";
  if (value === null) return "unmeasured:null";
  if (typeof value === "number" && !Number.isFinite(value)) {
    return `unmeasured:${String(value)}`;
  }
  return value;
}

function canonicalizeValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => canonicalizeValue(item));
  }
  if (value !== null && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort()) {
      const prop = (value as Record<string, unknown>)[key];
      if (prop !== undefined) {
        out[key] = canonicalizeValue(prop);
      }
    }
    return out;
  }
  return value;
}

function stableJson(value: unknown): string {
  return JSON.stringify(canonicalizeValue(value));
}

export function evaluateCyberneticsFeedback(
  input: CyberneticsFeedbackInput,
  now: Date = new Date(),
): CyberneticsFeedbackResult {
  if (!(now instanceof Date) || !Number.isFinite(now.getTime())) {
    throw new Error("invalid-cybernetics-clock");
  }

  const hardBlocks: string[] = [];
  const holdReasons: string[] = [];
  const revertReasons: string[] = [];

  const actorLayer: VsmLayer = input.actorLayer ?? "S1-3-operational";
  const minWipOrRate = input.minWipOrRate ?? 0;
  const hysteresisBand = input.hysteresisBand ?? 0;
  const priorActuating = input.priorActuating ?? false;
  const polarity: LoopPolarity = input.polarity ?? "unknown";
  const secretsLogged = input.secretsLogged ?? false;
  const mutatesPort8788 = input.mutatesPort8788 ?? false;
  const ownedOrgScope = input.ownedOrgScope ?? true;

  const inputsDigest = createHash("sha256")
    .update(
      stableJson({
        schema: CYBERNETICS_FEEDBACK_SCHEMA,
        scope: CYBERNETICS_FEEDBACK_SCOPE,
        policyScope: CYBERNETICS_FEEDBACK_POLICY_SCOPE,
        version: CYBERNETICS_FEEDBACK_VERSION,
        evaluationId: input.evaluationId,
        initiativeScope: input.initiativeScope,
        loopId: input.loopId,
        contractId: input.contractId ?? null,
        vsmLayer: input.vsmLayer,
        actorLayer,
        observedAt: input.observedAt,
        hold: input.hold,
        crtChanged: input.crtChanged,
        requiresOwner: input.requiresOwner,
        clearsValidFourTreeRecords: input.clearsValidFourTreeRecords ?? false,
        secretsLogged,
        mutatesPort8788,
        ownedOrgScope,
        target: encodeNumberForDigest(input.target),
        measured: encodeNumberForDigest(input.measured),
        delaySteps: encodeNumberForDigest(input.delaySteps),
        loopGain: encodeNumberForDigest(input.loopGain),
        polarity,
        currentWipOrRate: encodeNumberForDigest(input.currentWipOrRate),
        minWipOrRate: encodeNumberForDigest(minWipOrRate),
        maxWipOrRate: encodeNumberForDigest(input.maxWipOrRate),
        deadband: encodeNumberForDigest(input.deadband),
        dampingFactor: encodeNumberForDigest(input.dampingFactor),
        maxStepDelta: encodeNumberForDigest(input.maxStepDelta),
        hysteresisBand: encodeNumberForDigest(hysteresisBand),
        priorActuating,
        controllerActions: encodeNumberForDigest(input.controllerActions),
        disturbanceClasses: encodeNumberForDigest(input.disturbanceClasses),
        rewardGovernance: input.rewardGovernance ?? null,
        wellbecomingSlowdown: input.wellbecomingSlowdown ?? null,
      }),
    )
    .digest("hex");

  // 1. Structural & safety hard blocks.
  if (typeof input.evaluationId !== "string" || input.evaluationId.trim() === "") {
    hardBlocks.push("schema:missing-evaluation-id");
  }
  if (typeof input.initiativeScope !== "string" || input.initiativeScope.trim() === "") {
    hardBlocks.push("schema:missing-initiative-scope");
  }
  if (typeof input.loopId !== "string" || input.loopId.trim() === "") {
    hardBlocks.push("schema:missing-loop-id");
  }
  if (typeof input.hold !== "boolean") hardBlocks.push("schema:hold-must-be-boolean");
  if (typeof input.crtChanged !== "boolean") hardBlocks.push("schema:crt-changed-must-be-boolean");
  if (typeof input.requiresOwner !== "boolean") {
    hardBlocks.push("schema:requires-owner-must-be-boolean");
  }
  if (secretsLogged !== false) hardBlocks.push("ADR-0093:secrets-logged-must-be-false");
  if (mutatesPort8788 !== false) hardBlocks.push("port-8788:mutation-forbidden");
  if (ownedOrgScope === false) hardBlocks.push("scope:non-owned-org-forbidden");
  if (input.clearsValidFourTreeRecords === true) {
    hardBlocks.push("gate:cannot-clear-valid-four-tree-records");
  }

  if (!isFiniteNumber(input.currentWipOrRate) || input.currentWipOrRate < 0) {
    hardBlocks.push("bounds:invalid-current-wip-or-rate");
  }
  if (!isFiniteNumber(minWipOrRate) || minWipOrRate < 0) {
    hardBlocks.push("bounds:invalid-min-wip-or-rate");
  }
  if (
    !isFiniteNumber(input.maxWipOrRate) ||
    (isFiniteNumber(minWipOrRate) && input.maxWipOrRate < minWipOrRate)
  ) {
    hardBlocks.push("bounds:invalid-max-wip-or-rate");
  }
  if (!isFiniteNumber(input.deadband) || input.deadband < 0) {
    hardBlocks.push("bounds:invalid-deadband");
  }
  if (!isFiniteNumber(input.dampingFactor) || input.dampingFactor <= 0 || input.dampingFactor > 1) {
    hardBlocks.push("bounds:invalid-damping-factor");
  }
  if (!isFiniteNumber(input.maxStepDelta) || input.maxStepDelta <= 0) {
    hardBlocks.push("bounds:invalid-max-step-delta");
  }
  if (!isFiniteNumber(hysteresisBand) || hysteresisBand < 0) {
    hardBlocks.push("bounds:invalid-hysteresis-band");
  }

  // 2. Explicit `unmeasured` preservation (never coerced to 0 or pass).
  const target: number | "unmeasured" = isFiniteNumber(input.target) ? input.target : "unmeasured";
  const measured: number | "unmeasured" = isFiniteNumber(input.measured)
    ? input.measured
    : "unmeasured";
  const delaySteps: number | "unmeasured" = isFiniteNumber(input.delaySteps)
    ? input.delaySteps
    : "unmeasured";
  const loopGain: number | "unmeasured" = isFiniteNumber(input.loopGain)
    ? input.loopGain
    : "unmeasured";

  const measurements = {
    target: target === "unmeasured" ? "unmeasured" : "measured",
    measured: measured === "unmeasured" ? "unmeasured" : "measured",
    delaySteps: delaySteps === "unmeasured" ? "unmeasured" : "measured",
    loopGain: loopGain === "unmeasured" ? "unmeasured" : "measured",
  } as const;

  const unmeasuredFields = (Object.keys(measurements) as Array<keyof typeof measurements>).filter(
    (key) => measurements[key] === "unmeasured",
  );
  if (unmeasuredFields.length > 0) {
    holdReasons.push(`unmeasured:${unmeasuredFields.join(",")}`);
  }

  const error: number | "unmeasured" =
    typeof target === "number" && typeof measured === "number"
      ? round4(target - measured)
      : "unmeasured";

  // 3. JUN-1250 stability check (sign alone never proves stability).
  let stabilityStatus: StabilityStatus;
  let stabilityProduct: number | "unmeasured" = "unmeasured";
  if (polarity === "reinforcing" || polarity === "non-balancing") {
    stabilityStatus = "unstable-sign";
    holdReasons.push("JUN-1250:non-balancing-polarity");
  } else if (typeof loopGain === "number" && loopGain <= 0) {
    stabilityStatus = "unstable-sign";
    holdReasons.push("JUN-1250:non-positive-loop-gain");
  } else if (typeof delaySteps !== "number" || typeof loopGain !== "number" || polarity === "unknown") {
    stabilityStatus = "unverified";
    holdReasons.push("JUN-1250:unmeasured-stability-parameters");
  } else if (delaySteps <= 0) {
    stabilityStatus = "unverified";
    holdReasons.push("JUN-1250:non-positive-delay-steps");
  } else {
    stabilityProduct = round4(delaySteps * loopGain);
    if (stabilityProduct >= CYBERNETICS_FEEDBACK_STABILITY_PRODUCT_LIMIT) {
      stabilityStatus = "oscillation-risk";
      holdReasons.push("JUN-1250:delay-gain-oscillation-risk");
    } else {
      stabilityStatus = "stable";
    }
  }

  // 4. Ashby requisite variety (controllerActions >= disturbanceClasses).
  let varietyStatus: VarietyStatus;
  if (!isNonNegInt(input.controllerActions) || !isNonNegInt(input.disturbanceClasses)) {
    varietyStatus = "unverified";
    holdReasons.push("ashby:unmeasured-variety");
  } else if (input.controllerActions < input.disturbanceClasses) {
    varietyStatus = "insufficient-variety";
    holdReasons.push("ashby:insufficient-variety");
  } else {
    varietyStatus = "sufficient";
  }

  // 5. VSM layer separation (S1-3-operational / S4-policy-design / S5-owner-gate).
  let vsmLayerViolation = false;
  let effectiveRequiresOwner = input.requiresOwner === true;
  if (!isVsmLayer(input.vsmLayer) || !isVsmLayer(actorLayer)) {
    hardBlocks.push("vsm:invalid-layer");
  } else if (input.vsmLayer === "S5-owner-gate") {
    effectiveRequiresOwner = true;
    vsmLayerViolation = true;
    holdReasons.push("vsm:s5-owner-gate-isolated");
  } else if (actorLayer === "S1-3-operational" && input.vsmLayer === "S4-policy-design") {
    vsmLayerViolation = true;
    holdReasons.push("vsm:s1-3-cannot-modify-s4-policy");
  }

  // 6. Gate isolation.
  const gateHeld =
    input.hold === true ||
    input.crtChanged === true ||
    effectiveRequiresOwner ||
    vsmLayerViolation;
  if (input.hold === true) holdReasons.push("gate:hold-active");
  if (input.crtChanged === true) holdReasons.push("gate:crt-changed");
  if (input.requiresOwner === true) holdReasons.push("gate:requires-owner");

  // 7. JUN-1841 reward governance rollback.
  let rewardGovernanceStatus: RewardGovernanceStatus = "keep-baseline";
  let revertedToBaseline = false;
  const rg = input.rewardGovernance;
  if (rg) {
    if (rg.selfScoredOrCriteriaAltered === true) {
      hardBlocks.push("JUN-1841:self-scoring-or-criteria-alteration-forbidden");
      rewardGovernanceStatus = "revert-baseline";
      revertedToBaseline = true;
      revertReasons.push("JUN-1841:self-scoring-or-criteria-alteration-forbidden");
    }
    if (rg.regressionDetected === true) revertReasons.push("JUN-1841:regression-detected");
    if (rg.postTrialDeclineDetected === true) revertReasons.push("JUN-1841:post-trial-decline");
    if (rg.independentVerifierSigned === false) revertReasons.push("JUN-1841:unsigned-reward-week");
    if (rg.comparableWeeksMeasured === false) revertReasons.push("JUN-1841:missing-comparable-weeks");
    if (rg.trialActive === true) {
      if (
        rg.independentVerifierSigned !== true &&
        !revertReasons.includes("JUN-1841:unsigned-reward-week")
      ) {
        revertReasons.push("JUN-1841:missing-verifier-signature");
      }
      if (
        rg.comparableWeeksMeasured !== true &&
        !revertReasons.includes("JUN-1841:missing-comparable-weeks")
      ) {
        revertReasons.push("JUN-1841:missing-comparable-weeks");
      }
      if (
        rg.regressionDetected !== false &&
        !revertReasons.includes("JUN-1841:regression-detected")
      ) {
        revertReasons.push("JUN-1841:unverified-regression-state");
      }
      if (
        rg.postTrialDeclineDetected !== false &&
        !revertReasons.includes("JUN-1841:post-trial-decline")
      ) {
        revertReasons.push("JUN-1841:unverified-post-trial-state");
      }
    }
    if (revertReasons.length > 0) {
      rewardGovernanceStatus = "revert-baseline";
      revertedToBaseline = true;
    } else if (rg.trialActive === true) {
      rewardGovernanceStatus = "adopt-trial";
    }
  }

  // 8. AWAI-4546 (G2/G3/G8) human wellbecoming slowdown boundary.
  let wellbecomingBoundaryStatus: WellbecomingBoundaryStatus = "not-applicable";
  const wb = input.wellbecomingSlowdown;
  if (wb?.appliesToHumanWellbecoming) {
    const wbViolations: string[] = [];
    if (wb.optIn !== true) {
      wbViolations.push("AWAI-4546:wellbecoming-slowdown-requires-opt-in");
    }
    if (wb.nonComparative !== true) {
      wbViolations.push("AWAI-4546:wellbecoming-slowdown-must-be-non-comparative");
    }
    if (wb.nonPunitive !== true) {
      wbViolations.push("AWAI-4546:wellbecoming-slowdown-must-be-non-punitive");
    }
    if (wb.storesRawOffDevice === true) {
      wbViolations.push("AWAI-4546:raw-wellbecoming-off-device");
    }
    if (wb.usesPopulationRanking === true) {
      wbViolations.push("AWAI-4546:population-ranking-forbidden");
    }
    if (wb.coupledToRewardOrCredit === true) {
      wbViolations.push("AWAI-4546:wellbecoming-coupled-to-reward-or-credit");
    }
    for (const fieldName of wb.fieldNames ?? []) {
      if (typeof fieldName !== "string") continue;
      const lower = fieldName.toLowerCase();
      for (const token of FORBIDDEN_WELLBECOMING_FIELD_TOKENS) {
        if (lower.includes(token)) {
          wbViolations.push(`AWAI-4546:forbidden-field-token:${fieldName}:${token}`);
          break;
        }
      }
    }
    if (wbViolations.length > 0) {
      wellbecomingBoundaryStatus = "violated";
      hardBlocks.push(...wbViolations);
    } else {
      wellbecomingBoundaryStatus = "compliant";
    }
  }

  // 9. Freshness check (<= 30 min; invalid, future, or stale -> hold).
  let freshnessHold = false;
  if (typeof input.observedAt !== "string" || !ISO_WITH_TZ_RE.test(input.observedAt)) {
    freshnessHold = true;
    holdReasons.push("freshness:invalid-observed-at");
  } else {
    const observedMs = Date.parse(input.observedAt);
    if (!Number.isFinite(observedMs)) {
      freshnessHold = true;
      holdReasons.push("freshness:invalid-observed-at");
    } else {
      const ageMs = now.getTime() - observedMs;
      if (ageMs < 0) {
        freshnessHold = true;
        holdReasons.push("freshness:observation-in-future");
      } else if (ageMs > CYBERNETICS_FEEDBACK_MAX_OBSERVATION_AGE_MS) {
        freshnessHold = true;
        holdReasons.push("freshness:observation-stale");
      }
    }
  }

  const baseResult = {
    schema: CYBERNETICS_FEEDBACK_SCHEMA,
    scope: CYBERNETICS_FEEDBACK_SCOPE,
    policyScope: CYBERNETICS_FEEDBACK_POLICY_SCOPE,
    version: CYBERNETICS_FEEDBACK_VERSION,
    evaluationId: input.evaluationId,
    initiativeScope: input.initiativeScope,
    loopId: input.loopId,
    vsmLayer: input.vsmLayer,
    actorLayer,
    measurements,
    unmeasuredFields,
    target,
    measured,
    delaySteps,
    loopGain,
    error,
    stabilityStatus,
    stabilityProduct,
    varietyStatus,
    rewardGovernanceStatus,
    revertedToBaseline,
    wellbecomingBoundaryStatus,
    requiresOwner: effectiveRequiresOwner,
    preserveValidTrees: true as const,
    inputsDigest,
    evaluatedAt: now.toISOString(),
    authority: "proposal-only" as const,
    proposalOnly: true as const,
    grantsAuthority: false as const,
    dataEqualsAuthority: false as const,
    maxStartsWhenHeld: CYBERNETICS_FEEDBACK_MAX_STARTS_WHEN_HELD,
  };

  // 10. Strict fail-closed precedence.
  if (hardBlocks.length > 0) {
    return {
      ...baseResult,
      decision: "fail-closed-block",
      proposedDelta: 0,
      proposedWipOrRate: null,
      maxStartsProposal: CYBERNETICS_FEEDBACK_MAX_STARTS_WHEN_HELD,
      nextActuating: false,
      reasons: [...hardBlocks, ...revertReasons, ...holdReasons],
    };
  }

  if (gateHeld) {
    return {
      ...baseResult,
      decision: "hold",
      proposedDelta: 0,
      proposedWipOrRate: null,
      maxStartsProposal: CYBERNETICS_FEEDBACK_MAX_STARTS_WHEN_HELD,
      nextActuating: false,
      reasons: [...holdReasons, ...revertReasons],
    };
  }

  if (rewardGovernanceStatus === "revert-baseline") {
    return {
      ...baseResult,
      decision: "revert-baseline",
      proposedDelta: 0,
      proposedWipOrRate: null,
      maxStartsProposal: CYBERNETICS_FEEDBACK_MAX_STARTS_WHEN_HELD,
      revertedToBaseline: true,
      nextActuating: false,
      reasons: [...revertReasons, ...holdReasons],
    };
  }

  if (
    freshnessHold ||
    unmeasuredFields.length > 0 ||
    stabilityStatus !== "stable" ||
    varietyStatus !== "sufficient"
  ) {
    return {
      ...baseResult,
      decision: "hold",
      proposedDelta: 0,
      proposedWipOrRate: null,
      maxStartsProposal: CYBERNETICS_FEEDBACK_MAX_STARTS_WHEN_HELD,
      nextActuating: false,
      reasons: holdReasons,
    };
  }

  // 11. Wiener deadband + damping + hysteresis bounded WIP/rate delta proposal.
  const activeThreshold = priorActuating ? input.deadband : input.deadband + hysteresisBand;
  if (Math.abs(error as number) <= activeThreshold) {
    return {
      ...baseResult,
      decision: "no-op-deadband",
      proposedDelta: 0,
      proposedWipOrRate: round4(input.currentWipOrRate),
      maxStartsProposal: Math.max(0, Math.floor(input.currentWipOrRate)),
      nextActuating: false,
      reasons: [
        priorActuating ? "wiener:within-deadband" : "wiener:within-deadband-plus-hysteresis",
      ],
    };
  }

  const dampedRaw = (error as number) * (loopGain as number) * input.dampingFactor;
  const stepClamped = Math.max(-input.maxStepDelta, Math.min(input.maxStepDelta, dampedRaw));
  const bounded = Math.max(
    minWipOrRate,
    Math.min(input.maxWipOrRate, input.currentWipOrRate + stepClamped),
  );
  const rawProposedDelta = round4(bounded - input.currentWipOrRate);

  if (wellbecomingBoundaryStatus === "compliant" && rawProposedDelta > 0) {
    const unchanged = round4(input.currentWipOrRate);
    return {
      ...baseResult,
      decision: "no-op-deadband",
      proposedDelta: 0,
      proposedWipOrRate: unchanged,
      maxStartsProposal: Math.max(0, Math.floor(unchanged)),
      nextActuating: false,
      reasons: ["AWAI-4546:opt-in-slowdown-caps-expansion"],
    };
  }

  const proposedDelta = rawProposedDelta;
  const proposedWipOrRate = round4(input.currentWipOrRate + proposedDelta);
  const maxStartsProposal = Math.max(0, Math.floor(proposedWipOrRate));

  return {
    ...baseResult,
    decision: proposedDelta === 0 ? "no-op-deadband" : "propose-adjust",
    proposedDelta,
    proposedWipOrRate,
    maxStartsProposal,
    nextActuating: proposedDelta !== 0,
    reasons: [
      proposedDelta === 0
        ? "wiener:clamped-at-wip-boundary"
        : "wiener:bounded-negative-feedback-proposal",
    ],
  };
}

export function buildCyberneticsEvaluationActionParams(
  input: CyberneticsFeedbackInput,
  result: CyberneticsFeedbackResult,
  opts?: CyberneticsEvaluationActionParamsOptions,
): Record<string, unknown> {
  return {
    evaluationId: result.evaluationId,
    schemaVersion: result.schema,
    policyVersion: result.version,
    scope: result.scope,
    initiativeScope: result.initiativeScope,
    loopId: result.loopId,
    contractId: opts?.contractId ?? input.contractId ?? "",
    vsmLayer: result.vsmLayer,
    actorLayer: result.actorLayer,
    decision: result.decision,
    observedAt: input.observedAt,
    evaluatedAt: result.evaluatedAt,
    target: String(result.target),
    measured: String(result.measured),
    error: String(result.error),
    delaySteps: String(result.delaySteps),
    loopGain: String(result.loopGain),
    stabilityStatus: result.stabilityStatus,
    stabilityProduct: String(result.stabilityProduct),
    varietyStatus: result.varietyStatus,
    rewardGovernanceStatus: result.rewardGovernanceStatus,
    revertedToBaseline: result.revertedToBaseline,
    wellbecomingBoundaryStatus: result.wellbecomingBoundaryStatus,
    proposedDelta: result.proposedDelta,
    proposedWipOrRate:
      result.proposedWipOrRate === null ? "unmeasured" : String(result.proposedWipOrRate),
    maxStartsProposal: result.maxStartsProposal,
    maxStartsWhenHeld: result.maxStartsWhenHeld,
    nextActuating: result.nextActuating,
    requiresOwner: result.requiresOwner,
    preserveValidTrees: result.preserveValidTrees,
    proposalOnly: result.proposalOnly,
    grantsAuthority: result.grantsAuthority,
    dataEqualsAuthority: result.dataEqualsAuthority,
    unmeasuredFieldsJson: JSON.stringify(result.unmeasuredFields),
    reasonsJson: JSON.stringify(result.reasons),
    inputsDigest: result.inputsDigest,
    egressPermitted: false,
    executionMode: opts?.executionMode ?? "VALIDATE_ONLY",
    validationDigest: opts?.validationDigest ?? "",
    governanceStatus: opts?.governanceStatus ?? "admitted",
    createdAt: opts?.createdAt ?? result.evaluatedAt,
  };
}
