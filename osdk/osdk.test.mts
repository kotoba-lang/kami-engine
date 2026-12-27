import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import {
  ACTION_BINDINGS,
  CROSS_ONTOLOGY_MODE,
  CYBERNETICS_FEEDBACK_SCHEMA,
  ONTOLOGY_RID,
  type ActionApiName,
} from "./constants.mts";
import {
  buildCyberneticsEvaluationActionParams,
  computeValidationDigest,
  createDomainOsdkRuntime,
  evaluateCyberneticsFeedback,
  getSchemaSummary,
  type CyberneticsFeedbackInput,
} from "./runtime.mts";

const osdkDir = import.meta.dirname;

describe("kotoba-lang/kami-engine Palantir OSDK & Kotoba OaC", () => {
  it("matches compiled ontology IR, generated SDK manifest, and Kotoba OaC companion", () => {
    const manifest = JSON.parse(readFileSync(join(osdkDir, "sdk-manifest.json"), "utf8")) as {
      ontologyRid: string;
      ontologySha256: string;
      sdkTreeSha256: string;
      fileCount: number;
    };
    const summary = getSchemaSummary();

    assert.equal(manifest.ontologyRid, ONTOLOGY_RID);
    assert.match(manifest.ontologySha256, /^[0-9a-f]{64}$/);
    assert.match(manifest.sdkTreeSha256, /^[0-9a-f]{64}$/);
    assert.ok(manifest.fileCount >= 6);
    assert.ok(summary.objectTypes.length >= 3);
    assert.ok(summary.objectTypes.includes("CyberneticsFeedbackLoop"));
    assert.ok(summary.objectTypes.includes("CyberneticsFeedbackEvaluation"));
    assert.ok(summary.actionTypes.length >= 3);
    assert.ok(summary.actionTypes.includes("record-cybernetics-feedback-evaluation"));
    assert.ok(summary.linkTypes.length >= 2);
    assert.ok(summary.linkTypes.includes("contract-governs-cybernetics-loop"));
    assert.ok(summary.linkTypes.includes("cybernetics-loop-has-evaluation"));
    assert.equal(summary.kotobaOacPresent, true);

    const oacTxt = readFileSync(join(osdkDir, "ontology.oac.kotoba"), "utf8");
    assert.match(oacTxt, /\(:schema-version "kotoba\/oac\/v1"\)/);
    assert.match(oacTxt, /CyberneticsFeedbackLoop/);
    assert.match(oacTxt, /CyberneticsFeedbackEvaluation/);
    assert.match(oacTxt, /record-cybernetics-feedback-evaluation/);

    if (CROSS_ONTOLOGY_MODE) {
      assert.equal(summary.interfaceTypes.length, 0, "Zero duplicate local interfaces in cross-ontology mode");
      assert.ok(summary.importedInterfaceTypes.includes("gov.DomainGovernedArtifact"));
      assert.ok(summary.importedObjectTypes.includes("gov.RepositoryAnchor"));
      assert.ok(summary.crossOntologyLinks.length >= 2, "Expected >= 2 cross-ontology defineLinks");
      assert.equal(summary.docsManifestPresent, true);
      assert.match(oacTxt, /\(:imports \[/);
    }
  });

  it("enforces VALIDATE_ONLY -> VALIDATE_AND_EXECUTE and Green-Cross fail-closed", () => {
    const runtime = createDomainOsdkRuntime();
    const firstAction = Object.keys(ACTION_BINDINGS)[0] as ActionApiName;
    const binding = ACTION_BINDINGS[firstAction];

    // Reject missing primary key fail-closed
    const badPk = runtime.executeAction(firstAction, "VALIDATE_ONLY", { egressPermitted: false });
    assert.equal(badPk.ok, false);

    // Reject egressPermitted=true fail-closed (ADR-2608130100)
    const badEgress = runtime.executeAction(firstAction, "VALIDATE_ONLY", {
      [binding.primaryKey]: "id-1",
      egressPermitted: true,
    });
    assert.equal(badEgress.ok, false);

    // Reject secret leak (ADR-0093)
    const badSecretKey = runtime.executeAction(firstAction, "VALIDATE_ONLY", {
      [binding.primaryKey]: "id-secret-key",
      egressPermitted: false,
      token: "synthetic-redacted-key",
    });
    assert.equal(badSecretKey.ok, false);

    const badSecretVal = runtime.executeAction(firstAction, "VALIDATE_ONLY", {
      [binding.primaryKey]: "id-secret-val",
      egressPermitted: false,
      note: ["ghp", "syntheticTest00000000000000000"].join("_"),
    });
    assert.equal(badSecretVal.ok, false);

    // Pass VALIDATE_ONLY then VALIDATE_AND_EXECUTE
    const payload: Record<string, unknown> = {
      [binding.primaryKey]: "id-valid-001",
      egressPermitted: false,
      executionMode: "VALIDATE_ONLY",
      governanceStatus: "admitted",
      createdAt: "2026-12-15T00:00:00.000Z",
    };
    const digest = computeValidationDigest(payload);
    payload.validationDigest = digest;

    const dry = runtime.executeAction(firstAction, "VALIDATE_ONLY", payload);
    assert.equal(dry.ok, true);
    assert.equal(runtime.listObjects(binding.objectType).length, 0);

    const exec = runtime.executeAction(firstAction, "VALIDATE_AND_EXECUTE", {
      ...payload,
      executionMode: "VALIDATE_AND_EXECUTE",
    });
    assert.equal(exec.ok, true);
    assert.equal(runtime.listObjects(binding.objectType).length, 1);

    // Reject duplicate execution idempotency violation
    const dup = runtime.executeAction(firstAction, "VALIDATE_AND_EXECUTE", payload);
    assert.equal(dup.ok, false);
  });
});

describe("awai.cybernetics-feedback.v1 negative-feedback governance (KOTOBA-1101 / JUN-1876)", () => {
  const NOW = new Date("2026-12-27T12:00:00.000Z");
  const FRESH_OBS = "2026-12-27T11:50:00.000Z";

  function baseInput(overrides: Partial<CyberneticsFeedbackInput> = {}): CyberneticsFeedbackInput {
    return {
      evaluationId: "eval-kami-001",
      initiativeScope: "codex:KOTOBA-1101",
      loopId: "loop-kami-contract-parity",
      contractId: "contract-kami-engine-v1",
      vsmLayer: "S1-3-operational",
      actorLayer: "S1-3-operational",
      observedAt: FRESH_OBS,
      hold: false,
      crtChanged: false,
      requiresOwner: false,
      clearsValidFourTreeRecords: false,
      secretsLogged: false,
      mutatesPort8788: false,
      ownedOrgScope: true,
      target: 10,
      measured: 6,
      delaySteps: 2,
      loopGain: 0.4,
      polarity: "balancing",
      currentWipOrRate: 4,
      minWipOrRate: 0,
      maxWipOrRate: 8,
      deadband: 0.5,
      dampingFactor: 0.5,
      maxStepDelta: 1,
      hysteresisBand: 0.5,
      priorActuating: false,
      controllerActions: 4,
      disturbanceClasses: 3,
      ...overrides,
    };
  }

  function assertProposalInvariants(result: ReturnType<typeof evaluateCyberneticsFeedback>) {
    assert.equal(result.schema, CYBERNETICS_FEEDBACK_SCHEMA);
    assert.equal(result.authority, "proposal-only");
    assert.equal(result.proposalOnly, true);
    assert.equal(result.grantsAuthority, false);
    assert.equal(result.dataEqualsAuthority, false);
    assert.equal(result.maxStartsWhenHeld, 0);
    assert.equal(result.preserveValidTrees, true);
  }

  it("proposes bounded damped negative-feedback adjustment with deterministic digest", () => {
    const input = baseInput();
    const first = evaluateCyberneticsFeedback(input, NOW);
    const second = evaluateCyberneticsFeedback(input, NOW);
    assertProposalInvariants(first);
    assert.equal(first.decision, "propose-adjust");
    assert.equal(first.stabilityStatus, "stable");
    assert.equal(first.stabilityProduct, 0.8);
    assert.equal(first.varietyStatus, "sufficient");
    assert.equal(first.error, 4);
    assert.equal(first.proposedDelta, 0.8);
    assert.equal(first.proposedWipOrRate, 4.8);
    assert.equal(first.maxStartsProposal, 4);
    assert.equal(first.nextActuating, true);
    assert.equal(first.inputsDigest, second.inputsDigest);
    assert.match(first.inputsDigest, /^[0-9a-f]{64}$/);

    // Clamps to maxStepDelta and maxWipOrRate
    const clampedStep = evaluateCyberneticsFeedback(baseInput({ target: 20, measured: 0 }), NOW);
    assert.equal(clampedStep.decision, "propose-adjust");
    assert.equal(clampedStep.proposedDelta, 1);

    const clampedMax = evaluateCyberneticsFeedback(
      baseInput({ target: 20, measured: 0, currentWipOrRate: 7.7, maxWipOrRate: 8 }),
      NOW,
    );
    assert.equal(clampedMax.proposedDelta, 0.3);
    assert.equal(clampedMax.proposedWipOrRate, 8);
  });

  it("applies Wiener deadband and hysteresis", () => {
    // |error|=0.8 <= deadband(0.5) + hysteresis(0.5) when not priorActuating
    const suppressed = evaluateCyberneticsFeedback(
      baseInput({ target: 6.8, measured: 6, priorActuating: false }),
      NOW,
    );
    assertProposalInvariants(suppressed);
    assert.equal(suppressed.decision, "no-op-deadband");
    assert.equal(suppressed.proposedDelta, 0);
    assert.equal(suppressed.nextActuating, false);
    assert.ok(suppressed.reasons.includes("wiener:within-deadband-plus-hysteresis"));

    // |error|=0.8 > deadband(0.5) when priorActuating=true
    const active = evaluateCyberneticsFeedback(
      baseInput({ target: 6.8, measured: 6, priorActuating: true }),
      NOW,
    );
    assert.equal(active.decision, "propose-adjust");
    assert.ok(active.proposedDelta > 0);
    assert.equal(active.nextActuating, true);
  });

  it("preserves missing, null, NaN, and Infinity as explicit unmeasured (never 0 or pass)", () => {
    for (const bad of [undefined, null, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
      const resTarget = evaluateCyberneticsFeedback(baseInput({ target: bad }), NOW);
      assertProposalInvariants(resTarget);
      assert.equal(resTarget.target, "unmeasured");
      assert.equal(resTarget.error, "unmeasured");
      assert.equal(resTarget.measurements.target, "unmeasured");
      assert.ok(resTarget.unmeasuredFields.includes("target"));
      assert.equal(resTarget.decision, "hold");
      assert.equal(resTarget.proposedDelta, 0);
      assert.equal(resTarget.maxStartsProposal, 0);

      const resMeasured = evaluateCyberneticsFeedback(baseInput({ measured: bad }), NOW);
      assert.equal(resMeasured.measured, "unmeasured");
      assert.equal(resMeasured.error, "unmeasured");
      assert.equal(resMeasured.decision, "hold");

      const resDelay = evaluateCyberneticsFeedback(baseInput({ delaySteps: bad }), NOW);
      assert.equal(resDelay.delaySteps, "unmeasured");
      assert.equal(resDelay.stabilityStatus, "unverified");
      assert.equal(resDelay.stabilityProduct, "unmeasured");
      assert.equal(resDelay.decision, "hold");

      const resGain = evaluateCyberneticsFeedback(baseInput({ loopGain: bad }), NOW);
      assert.equal(resGain.loopGain, "unmeasured");
      assert.equal(resGain.stabilityStatus, "unverified");
      assert.equal(resGain.stabilityProduct, "unmeasured");
      assert.equal(resGain.decision, "hold");
    }
  });

  it("enforces 30-minute observation freshness", () => {
    const exactBoundary = evaluateCyberneticsFeedback(
      baseInput({ observedAt: "2026-12-27T11:30:00.000Z" }),
      NOW,
    );
    assert.equal(exactBoundary.decision, "propose-adjust");

    for (const badTs of [
      "2026-12-27T11:29:59.000Z", // stale (30m + 1s)
      "2026-12-27T12:00:01.000Z", // future
      "not-a-timestamp",          // malformed
      "2026-12-27T11:50:00",      // missing timezone
    ]) {
      const res = evaluateCyberneticsFeedback(baseInput({ observedAt: badTs }), NOW);
      assertProposalInvariants(res);
      assert.equal(res.decision, "hold");
      assert.equal(res.proposedDelta, 0);
      assert.equal(res.maxStartsProposal, 0);
    }
  });

  it("isolates hold, crtChanged, requiresOwner, and safety blocks without clearing 4-tree records", () => {
    for (const gate of [
      { hold: true },
      { crtChanged: true },
      { requiresOwner: true },
    ]) {
      const res = evaluateCyberneticsFeedback(baseInput(gate), NOW);
      assertProposalInvariants(res);
      assert.equal(res.decision, "hold");
      assert.equal(res.proposedDelta, 0);
      assert.equal(res.maxStartsProposal, 0);
      assert.equal(res.preserveValidTrees, true);
    }

    for (const block of [
      { clearsValidFourTreeRecords: true },
      { secretsLogged: true },
      { mutatesPort8788: true },
      { ownedOrgScope: false },
    ]) {
      const res = evaluateCyberneticsFeedback(baseInput(block), NOW);
      assertProposalInvariants(res);
      assert.equal(res.decision, "fail-closed-block");
      assert.equal(res.proposedDelta, 0);
      assert.equal(res.maxStartsProposal, 0);
    }
  });

  it("enforces JUN-1250 stability checks (sign alone never proves stability)", () => {
    const atLimit = evaluateCyberneticsFeedback(
      baseInput({ delaySteps: 2, loopGain: 0.5 }),
      NOW,
    );
    assert.equal(atLimit.stabilityStatus, "oscillation-risk");
    assert.equal(atLimit.stabilityProduct, 1);
    assert.equal(atLimit.decision, "hold");

    const aboveLimit = evaluateCyberneticsFeedback(
      baseInput({ delaySteps: 3, loopGain: 0.5 }),
      NOW,
    );
    assert.equal(aboveLimit.stabilityStatus, "oscillation-risk");
    assert.equal(aboveLimit.decision, "hold");

    for (const polarity of ["reinforcing", "non-balancing"] as const) {
      const res = evaluateCyberneticsFeedback(baseInput({ polarity }), NOW);
      assert.equal(res.stabilityStatus, "unstable-sign");
      assert.equal(res.decision, "hold");
    }

    const negGain = evaluateCyberneticsFeedback(baseInput({ loopGain: -0.2 }), NOW);
    assert.equal(negGain.stabilityStatus, "unstable-sign");
    assert.equal(negGain.decision, "hold");

    const signOnly = evaluateCyberneticsFeedback(
      baseInput({ polarity: "balancing", delaySteps: undefined, loopGain: undefined }),
      NOW,
    );
    assert.equal(signOnly.stabilityStatus, "unverified");
    assert.equal(signOnly.decision, "hold");
  });

  it("enforces Ashby requisite variety and VSM layer separation", () => {
    const lowVariety = evaluateCyberneticsFeedback(
      baseInput({ controllerActions: 2, disturbanceClasses: 3 }),
      NOW,
    );
    assert.equal(lowVariety.varietyStatus, "insufficient-variety");
    assert.equal(lowVariety.decision, "hold");

    const missingVariety = evaluateCyberneticsFeedback(
      baseInput({ controllerActions: undefined }),
      NOW,
    );
    assert.equal(missingVariety.varietyStatus, "unverified");
    assert.equal(missingVariety.decision, "hold");

    const s1ToS4 = evaluateCyberneticsFeedback(
      baseInput({ actorLayer: "S1-3-operational", vsmLayer: "S4-policy-design" }),
      NOW,
    );
    assert.equal(s1ToS4.decision, "hold");
    assert.ok(s1ToS4.reasons.includes("vsm:s1-3-cannot-modify-s4-policy"));

    const s5Gate = evaluateCyberneticsFeedback(
      baseInput({ vsmLayer: "S5-owner-gate" }),
      NOW,
    );
    assert.equal(s5Gate.decision, "hold");
    assert.equal(s5Gate.requiresOwner, true);
    assert.ok(s5Gate.reasons.includes("vsm:s5-owner-gate-isolated"));

    const invalidLayer = evaluateCyberneticsFeedback(
      baseInput({ vsmLayer: "S9-invalid" as CyberneticsFeedbackInput["vsmLayer"] }),
      NOW,
    );
    assert.equal(invalidLayer.decision, "fail-closed-block");
  });

  it("enforces JUN-1841 reward governance rollback without lifting holds", () => {
    for (const rg of [
      { trialActive: true, independentVerifierSigned: false, comparableWeeksMeasured: true, regressionDetected: false, postTrialDeclineDetected: false },
      { trialActive: true, independentVerifierSigned: true, comparableWeeksMeasured: false, regressionDetected: false, postTrialDeclineDetected: false },
      { trialActive: true, independentVerifierSigned: true, comparableWeeksMeasured: true, regressionDetected: true, postTrialDeclineDetected: false },
      { trialActive: true, independentVerifierSigned: true, comparableWeeksMeasured: true, regressionDetected: false, postTrialDeclineDetected: true },
    ]) {
      const res = evaluateCyberneticsFeedback(baseInput({ rewardGovernance: rg }), NOW);
      assertProposalInvariants(res);
      assert.equal(res.rewardGovernanceStatus, "revert-baseline");
      assert.equal(res.revertedToBaseline, true);
      assert.equal(res.decision, "revert-baseline");
      assert.equal(res.proposedDelta, 0);
      assert.equal(res.maxStartsProposal, 0);
    }

    const selfScored = evaluateCyberneticsFeedback(
      baseInput({ rewardGovernance: { trialActive: true, selfScoredOrCriteriaAltered: true } }),
      NOW,
    );
    assert.equal(selfScored.decision, "fail-closed-block");
    assert.equal(selfScored.rewardGovernanceStatus, "revert-baseline");
    assert.equal(selfScored.revertedToBaseline, true);

    const validTrialOnHold = evaluateCyberneticsFeedback(
      baseInput({
        hold: true,
        rewardGovernance: {
          trialActive: true,
          independentVerifierSigned: true,
          comparableWeeksMeasured: true,
          regressionDetected: false,
          postTrialDeclineDetected: false,
        },
      }),
      NOW,
    );
    assert.equal(validTrialOnHold.rewardGovernanceStatus, "adopt-trial");
    assert.equal(validTrialOnHold.decision, "hold");
    assert.equal(validTrialOnHold.proposedDelta, 0);
    assert.equal(validTrialOnHold.maxStartsProposal, 0);
  });

  it("enforces AWAI-4546 (G2/G3/G8) human wellbecoming slowdown boundary", () => {
    const compliantSlowdown = evaluateCyberneticsFeedback(
      baseInput({
        target: 2,
        measured: 6,
        wellbecomingSlowdown: {
          appliesToHumanWellbecoming: true,
          optIn: true,
          nonComparative: true,
          nonPunitive: true,
        },
      }),
      NOW,
    );
    assert.equal(compliantSlowdown.wellbecomingBoundaryStatus, "compliant");
    assert.equal(compliantSlowdown.decision, "propose-adjust");
    assert.ok(compliantSlowdown.proposedDelta < 0);

    const compliantCapsExpansion = evaluateCyberneticsFeedback(
      baseInput({
        target: 10,
        measured: 6,
        wellbecomingSlowdown: {
          appliesToHumanWellbecoming: true,
          optIn: true,
          nonComparative: true,
          nonPunitive: true,
        },
      }),
      NOW,
    );
    assert.equal(compliantCapsExpansion.wellbecomingBoundaryStatus, "compliant");
    assert.equal(compliantCapsExpansion.decision, "no-op-deadband");
    assert.equal(compliantCapsExpansion.proposedDelta, 0);
    assert.ok(compliantCapsExpansion.reasons.includes("AWAI-4546:opt-in-slowdown-caps-expansion"));

    for (const badWb of [
      { appliesToHumanWellbecoming: true, optIn: false, nonComparative: true, nonPunitive: true },
      { appliesToHumanWellbecoming: true, optIn: true, nonComparative: false, nonPunitive: true },
      { appliesToHumanWellbecoming: true, optIn: true, nonComparative: true, nonPunitive: false },
      { appliesToHumanWellbecoming: true, optIn: true, nonComparative: true, nonPunitive: true, storesRawOffDevice: true },
      { appliesToHumanWellbecoming: true, optIn: true, nonComparative: true, nonPunitive: true, usesPopulationRanking: true },
      { appliesToHumanWellbecoming: true, optIn: true, nonComparative: true, nonPunitive: true, coupledToRewardOrCredit: true },
      { appliesToHumanWellbecoming: true, optIn: true, nonComparative: true, nonPunitive: true, fieldNames: ["leaderboard_rank"] },
    ]) {
      const res = evaluateCyberneticsFeedback(baseInput({ wellbecomingSlowdown: badWb }), NOW);
      assert.equal(res.wellbecomingBoundaryStatus, "violated");
      assert.equal(res.decision, "fail-closed-block");
      assert.equal(res.proposedDelta, 0);
      assert.equal(res.maxStartsProposal, 0);
    }
  });

  it("validates and executes record-cybernetics-feedback-evaluation fail-closed", () => {
    const runtime = createDomainOsdkRuntime();
    const input = baseInput();
    const result = evaluateCyberneticsFeedback(input, NOW);
    const params = buildCyberneticsEvaluationActionParams(input, result, {
      executionMode: "VALIDATE_ONLY",
      governanceStatus: "admitted",
      createdAt: NOW.toISOString(),
    });
    params.validationDigest = computeValidationDigest(params);

    const dry = runtime.executeAction("record-cybernetics-feedback-evaluation", "VALIDATE_ONLY", params);
    assert.equal(dry.ok, true);
    assert.equal(runtime.listObjects("CyberneticsFeedbackEvaluation").length, 0);

    const exec = runtime.executeAction("record-cybernetics-feedback-evaluation", "VALIDATE_AND_EXECUTE", {
      ...params,
      executionMode: "VALIDATE_AND_EXECUTE",
    });
    assert.equal(exec.ok, true);
    assert.equal(runtime.listObjects("CyberneticsFeedbackEvaluation").length, 1);

    // Tampered proposal-only invariants fail closed
    for (const tampered of [
      { grantsAuthority: true },
      { dataEqualsAuthority: true },
      { proposalOnly: false },
      { maxStartsWhenHeld: 1 },
      { preserveValidTrees: false },
    ]) {
      const bad: Record<string, unknown> = {
        ...params,
        evaluationId: "eval-tampered",
        ...tampered,
      };
      bad.validationDigest = computeValidationDigest(bad);
      const res = runtime.executeAction("record-cybernetics-feedback-evaluation", "VALIDATE_ONLY", bad);
      assert.equal(res.ok, false);
    }

    // Hold decision with non-zero proposedDelta or maxStartsProposal fails closed
    const holdInput = baseInput({ evaluationId: "eval-hold", hold: true });
    const holdResult = evaluateCyberneticsFeedback(holdInput, NOW);
    const holdParams = buildCyberneticsEvaluationActionParams(holdInput, holdResult);
    for (const tampered of [
      { proposedDelta: 1 },
      { maxStartsProposal: 2 },
    ]) {
      const bad: Record<string, unknown> = { ...holdParams, ...tampered };
      bad.validationDigest = computeValidationDigest(bad);
      const res = runtime.executeAction("record-cybernetics-feedback-evaluation", "VALIDATE_ONLY", bad);
      assert.equal(res.ok, false);
    }
  });
});
