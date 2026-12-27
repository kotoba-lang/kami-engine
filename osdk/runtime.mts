import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createClient, type Client } from "@osdk/client";
import {
  ACTION_BINDINGS,
  CREDENTIAL_CARDS_ADR,
  CYBERNETICS_FEEDBACK_SCHEMA,
  GREEN_CROSS_ADR,
  OBJECT_TYPE_PRIMARY_KEYS,
  ONTOLOGY_API_NAME,
  ONTOLOGY_NAMESPACE,
  ONTOLOGY_RID,
  REPO_FULL_NAME,
  RESERVED_YATAVERSE_PORT,
  type ActionApiName,
  type ExecutionMode,
} from "./constants.mts";
import {
  CYBERNETICS_FEEDBACK_MAX_OBSERVATION_AGE_MS,
  CYBERNETICS_FEEDBACK_MAX_STARTS_WHEN_HELD,
  CYBERNETICS_FEEDBACK_POLICY_SCOPE,
  CYBERNETICS_FEEDBACK_SCOPE,
  CYBERNETICS_FEEDBACK_STABILITY_PRODUCT_LIMIT,
  CYBERNETICS_FEEDBACK_VERSION,
  FORBIDDEN_WELLBECOMING_FIELD_TOKENS,
  VSM_LAYERS,
  buildCyberneticsEvaluationActionParams,
  evaluateCyberneticsFeedback,
  type CyberneticsDecision,
  type CyberneticsEvaluationActionParamsOptions,
  type CyberneticsFeedbackInput,
  type CyberneticsFeedbackResult,
  type LoopPolarity,
  type MeasurementState,
  type RewardGovernanceInput,
  type RewardGovernanceStatus,
  type StabilityStatus,
  type VarietyStatus,
  type VsmLayer,
  type WellbecomingBoundaryStatus,
  type WellbecomingSlowdownInput,
} from "./cybernetics-feedback.mts";
import { $Actions, $Interfaces, $Objects, $ontologyRid } from "./sdk/dist/index.js";

const osdkDir = import.meta.dirname;
const SECRET_PATTERNS = [
  /\bsk-[A-Za-z0-9_-]{16,}\b/,
  /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{20,}\b/,
  /\bgithub_pat_[A-Za-z0-9_]{20,}\b/,
  /\blin_api_[A-Za-z0-9_]{16,}\b/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /-----BEGIN (?:RSA |EC |ED25519 |OPENSSH )?PRIVATE KEY-----/,
];

const FORBIDDEN_CREDENTIAL_KEYS = new Set([
  "privatekey",
  "private_key",
  "passphrase",
  "secret",
  "apikey",
  "api_key",
  "password",
  "token",
  "accesstoken",
  "access_token",
  "authorization",
  "cookie",
]);

export {
  $Actions,
  $Interfaces,
  $Objects,
  $ontologyRid,
  CYBERNETICS_FEEDBACK_MAX_OBSERVATION_AGE_MS,
  CYBERNETICS_FEEDBACK_MAX_STARTS_WHEN_HELD,
  CYBERNETICS_FEEDBACK_POLICY_SCOPE,
  CYBERNETICS_FEEDBACK_SCHEMA,
  CYBERNETICS_FEEDBACK_SCOPE,
  CYBERNETICS_FEEDBACK_STABILITY_PRODUCT_LIMIT,
  CYBERNETICS_FEEDBACK_VERSION,
  FORBIDDEN_WELLBECOMING_FIELD_TOKENS,
  VSM_LAYERS,
  buildCyberneticsEvaluationActionParams,
  evaluateCyberneticsFeedback,
};
export type {
  CyberneticsDecision,
  CyberneticsEvaluationActionParamsOptions,
  CyberneticsFeedbackInput,
  CyberneticsFeedbackResult,
  LoopPolarity,
  MeasurementState,
  RewardGovernanceInput,
  RewardGovernanceStatus,
  StabilityStatus,
  VarietyStatus,
  VsmLayer,
  WellbecomingBoundaryStatus,
  WellbecomingSlowdownInput,
};

export interface ActionReceipt {
  readonly actionApiName: ActionApiName;
  readonly objectType: string;
  readonly primaryKeyValue: string;
  readonly executionMode: ExecutionMode;
  readonly validationDigest: string;
  readonly egressPermitted: boolean;
  readonly recordedAt: string;
}

export interface OsdkActionResult {
  readonly ok: boolean;
  readonly reason?: string;
  readonly receipt?: ActionReceipt;
  readonly record?: Record<string, unknown>;
}

export function computeValidationDigest(payload: Record<string, unknown>): string {
  const sorted: Record<string, unknown> = {};
  for (const k of Object.keys(payload).sort()) {
    if (k !== "validationDigest" && k !== "executionMode") sorted[k] = payload[k];
  }
  return createHash("sha256").update(JSON.stringify(sorted)).digest("hex");
}

export function assertGreenCrossSafe(params: Record<string, unknown>): void {
  if (params.egressPermitted === true) {
    throw new Error(`Green-Cross violation (${GREEN_CROSS_ADR}): egressPermitted=true rejected fail-closed`);
  }
  for (const [k, v] of Object.entries(params)) {
    if (FORBIDDEN_CREDENTIAL_KEYS.has(k.toLowerCase())) {
      throw new Error(`Credential Cards violation (${CREDENTIAL_CARDS_ADR}): forbidden key "${k}"`);
    }
    if (typeof v === "string") {
      for (const re of SECRET_PATTERNS) {
        if (re.test(v)) {
          throw new Error(`Credential Cards violation (${CREDENTIAL_CARDS_ADR}): secret pattern in "${k}"`);
        }
      }
    }
  }
}

export function createDomainOsdkRuntime() {
  const stores = new Map<string, Map<string, Record<string, unknown>>>();
  for (const objectType of Object.keys(OBJECT_TYPE_PRIMARY_KEYS)) {
    stores.set(objectType, new Map());
  }
  const receipts: ActionReceipt[] = [];

  const localClient: Client = createClient("http://127.0.0.1:0", $ontologyRid, async () => "local-inprocess");

  function assertProposalOnlyCyberneticsParams(params: Record<string, unknown>): void {
    if (params.schemaVersion !== CYBERNETICS_FEEDBACK_SCHEMA) {
      throw new Error(
        `Cybernetics schema violation: expected "${CYBERNETICS_FEEDBACK_SCHEMA}"`,
      );
    }
    if (params.proposalOnly !== true) {
      throw new Error("Cybernetics authority violation: proposalOnly must be true");
    }
    if (params.grantsAuthority !== false) {
      throw new Error("Cybernetics authority violation: grantsAuthority must be false");
    }
    if (params.dataEqualsAuthority !== false) {
      throw new Error("Cybernetics authority violation: dataEqualsAuthority must be false");
    }
    if (params.maxStartsWhenHeld !== CYBERNETICS_FEEDBACK_MAX_STARTS_WHEN_HELD) {
      throw new Error("Cybernetics authority violation: maxStartsWhenHeld must be 0");
    }
    if (params.preserveValidTrees !== true) {
      throw new Error("Cybernetics gate violation: preserveValidTrees must be true");
    }
    if (
      params.decision === "hold" ||
      params.decision === "revert-baseline" ||
      params.decision === "fail-closed-block"
    ) {
      if (params.proposedDelta !== 0 || params.maxStartsProposal !== 0) {
        throw new Error(
          `Cybernetics gate violation: decision "${params.decision}" requires proposedDelta=0 and maxStartsProposal=0`,
        );
      }
    }
  }

  function executeAction(
    actionApiName: ActionApiName,
    mode: ExecutionMode,
    params: Record<string, unknown>,
  ): OsdkActionResult {
    const binding = ACTION_BINDINGS[actionApiName];
    if (!binding) {
      return { ok: false, reason: `Unknown action: ${String(actionApiName)}` };
    }
    try {
      assertGreenCrossSafe(params);
      if (actionApiName === "record-cybernetics-feedback-evaluation") {
        assertProposalOnlyCyberneticsParams(params);
      }
    } catch (err) {
      return { ok: false, reason: err instanceof Error ? err.message : String(err) };
    }
    const pkVal = params[binding.primaryKey];
    if (typeof pkVal !== "string" || !pkVal.trim()) {
      return { ok: false, reason: `Missing required primary key "${binding.primaryKey}"` };
    }
    const expectedDigest = computeValidationDigest(params);
    if (typeof params.validationDigest === "string" && params.validationDigest.length > 0 && params.validationDigest !== expectedDigest) {
      return { ok: false, reason: "Validation digest mismatch between VALIDATE_ONLY and execute payload" };
    }

    const store = stores.get(binding.objectType);
    if (!store) {
      return { ok: false, reason: `Unregistered objectType store: ${binding.objectType}` };
    }
    if (store.has(pkVal)) {
      return { ok: false, reason: `Duplicate ${binding.objectType} primary key: ${pkVal}` };
    }

    const receipt: ActionReceipt = {
      actionApiName,
      objectType: binding.objectType,
      primaryKeyValue: pkVal,
      executionMode: mode,
      validationDigest: expectedDigest,
      egressPermitted: false,
      recordedAt: new Date().toISOString(),
    };

    if (mode === "VALIDATE_ONLY") {
      return { ok: true, receipt };
    }

    const record: Record<string, unknown> = {
      ...params,
      __apiName: binding.objectType,
      __primaryKey: pkVal,
      egressPermitted: false,
      executionMode: mode,
      validationDigest: expectedDigest,
      governanceStatus: "recorded",
      updatedAt: receipt.recordedAt,
    };
    store.set(pkVal, record);
    receipts.push(receipt);
    return { ok: true, receipt, record };
  }

  function listObjects(objectType: string): Array<Record<string, unknown>> {
    return Array.from(stores.get(objectType)?.values() ?? []);
  }

  return {
    repo: REPO_FULL_NAME,
    ontologyRid: ONTOLOGY_RID,
    sdkOntologyRid: $ontologyRid,
    namespace: ONTOLOGY_NAMESPACE,
    ontologyApiName: ONTOLOGY_API_NAME,
    reservedYataversePort: RESERVED_YATAVERSE_PORT,
    client: localClient,
    executeAction,
    listObjects,
    getReceipts: () => [...receipts],
  };
}

export function getSchemaSummary() {
  const ontPath = join(osdkDir, "ontology.json");
  const raw = JSON.parse(readFileSync(ontPath, "utf8")) as {
    ontology?: {
      objectTypes?: Record<string, unknown>;
      actionTypes?: Record<string, unknown>;
      linkTypes?: Record<string, unknown>;
      interfaceTypes?: Record<string, unknown>;
    };
    importedOntology?: {
      objectTypes?: Record<string, unknown>;
      interfaceTypes?: Record<string, unknown>;
    };
  };
  const ont = raw.ontology ?? {};
  const imp = raw.importedOntology ?? {};
  const linkEntries = Object.values(ont.linkTypes ?? {}) as Array<{
    linkType?: {
      definition?: {
        oneToMany?: {
          objectTypeRidOneSide?: string;
          objectTypeRidManySide?: string;
        };
      };
    };
  }>;
  const crossLinks = linkEntries
    .filter((entry) => {
      const oneObj = entry?.linkType?.definition?.oneToMany?.objectTypeRidOneSide ?? "";
      const manyObj = entry?.linkType?.definition?.oneToMany?.objectTypeRidManySide ?? "";
      return /^(gov|oac)./.test(oneObj) || /^(gov|oac)./.test(manyObj);
    })
    .map((entry) => entry?.linkType?.definition?.oneToMany?.objectTypeRidOneSide ?? "");
  const kotobaOacPath = join(osdkDir, "ontology.oac.kotoba");
  const docsManifestPath = join(osdkDir, "docs-manifest.oac.kotoba");
  return {
    repo: REPO_FULL_NAME,
    ontologyRid: ONTOLOGY_RID,
    ontologyNamespace: ONTOLOGY_NAMESPACE,
    ontologyApiName: ONTOLOGY_API_NAME,
    objectTypes: Object.keys(ont.objectTypes ?? {}),
    actionTypes: Object.keys(ont.actionTypes ?? {}),
    linkTypes: Object.keys(ont.linkTypes ?? {}),
    interfaceTypes: Object.keys(ont.interfaceTypes ?? {}),
    importedInterfaceTypes: Object.keys(imp.interfaceTypes ?? {}),
    importedObjectTypes: Object.keys(imp.objectTypes ?? {}),
    crossOntologyLinks: crossLinks,
    kotobaOacPresent: existsSync(kotobaOacPath),
    docsManifestPresent: existsSync(docsManifestPath),
    adrs: { greenCross: GREEN_CROSS_ADR, credentialCards: CREDENTIAL_CARDS_ADR },
    reservedYataversePort: RESERVED_YATAVERSE_PORT,
  };
}
