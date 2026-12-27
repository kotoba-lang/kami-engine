import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKamiSceneFixture = defineObject({
  apiName: "KamiSceneFixture",
  displayName: "Scene Fixture",
  pluralDisplayName: "Scene Fixtures",
  description: "An EDN/YAML/URDF scene fixture used by Kami physics, rendering, or robotics subsystems for simulation and parity testing.",
  primaryKeyPropertyApiName: "fixtureId",
  titlePropertyApiName: "fixtureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    fixtureId: str(),
    fixturePath: str(),
    format: str(),
    isParityTested: bool(),
    lastModified: ts(),
    adapterId: str(),
    ledgerEntryId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdapterTarget = defineObject({
  apiName: "AdapterTarget",
  displayName: "Adapter Target",
  pluralDisplayName: "Adapter Targets",
  description: "A native or backend runtime target registered in docs/adapter-registry.edn, owned by an external adapter repository.",
  primaryKeyPropertyApiName: "adapterId",
  titlePropertyApiName: "adapterId",
  implementsInterfaces: interfaceMapping,
  properties: {
    adapterId: str(),
    adapterName: str(),
    backendType: str(),
    repositoryRef: str(),
    isActive: bool(),
    registeredAt: ts(),
    contractId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKamiContractArtifact = defineObject({
  apiName: "KamiContractArtifact",
  displayName: "Contract Artifact",
  pluralDisplayName: "Contract Artifacts",
  description: "A WIT interface contract, EDN IDL, or CLJC host-import-map artifact that defines the host interface surface between Kami modules.",
  primaryKeyPropertyApiName: "contractId",
  titlePropertyApiName: "contractId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contractId: str(),
    contractPath: str(),
    contractType: str(),
    isConsistent: bool(),
    lastVerified: ts(),
    adrId: str(),
    scriptId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKamiGameScript = defineObject({
  apiName: "KamiGameScript",
  displayName: "Game Script",
  pluralDisplayName: "Game Scripts",
  description: "A CLJK Clojure-WASM game-scripting artifact used by kami-clj-play or hermes automation profiles.",
  primaryKeyPropertyApiName: "scriptId",
  titlePropertyApiName: "scriptId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scriptId: str(),
    scriptPath: str(),
    gameName: str(),
    runtimeTarget: str(),
    isPlayable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKamiArchitectureDecision = defineObject({
  apiName: "KamiArchitectureDecision",
  displayName: "Architecture Decision",
  pluralDisplayName: "Architecture Decisions",
  description: "An ADR (Architecture Decision Record) in 90-docs/adr/ governing engine design, compatibility, or migration policy.",
  primaryKeyPropertyApiName: "adrId",
  titlePropertyApiName: "adrId",
  implementsInterfaces: interfaceMapping,
  properties: {
    adrId: str(),
    adrTitle: str(),
    decisionStatus: str(),
    affectedModules: str(),
    isSuperseded: bool(),
    decidedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKamiMigrationLedgerEntry = defineObject({
  apiName: "KamiMigrationLedgerEntry",
  displayName: "Migration Ledger Entry",
  pluralDisplayName: "Migration Ledger Entrys",
  description: "A single entry in docs/migration-ledger.json tracking a port-rewrite or cross-platform migration step.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    sourceModule: str(),
    targetModule: str(),
    migrationPhase: str(),
    isVerified: bool(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCyberneticsFeedbackLoop = defineObject({
  apiName: "CyberneticsFeedbackLoop",
  displayName: "Cybernetics Feedback Loop",
  pluralDisplayName: "Cybernetics Feedback Loops",
  description: "Proposal-only feedback-loop configuration governed under awai.cybernetics-feedback.v1 (JUN-1876 / KOTOBA-1101). Data != Authority; grants no execution authority.",
  primaryKeyPropertyApiName: "loopId",
  titlePropertyApiName: "loopId",
  implementsInterfaces: interfaceMapping,
  properties: {
    loopId: str(),
    schemaVersion: str(),
    initiativeScope: str(),
    contractId: str(),
    polarity: str(),
    vsmLayer: str(),
    meadowsBand: str(),
    delaySteps: str(),
    loopGain: str(),
    deadband: dbl(),
    dampingFactor: dbl(),
    hysteresisBand: dbl(),
    maxStepDelta: dbl(),
    minWipOrRate: dbl(),
    maxWipOrRate: dbl(),
    maxStartsWhenHeld: int(),
    proposalOnly: bool(),
    grantsAuthority: bool(),
    dataEqualsAuthority: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCyberneticsFeedbackEvaluation = defineObject({
  apiName: "CyberneticsFeedbackEvaluation",
  displayName: "Cybernetics Feedback Evaluation",
  pluralDisplayName: "Cybernetics Feedback Evaluations",
  description: "Proposal-only negative-feedback evaluation under awai.cybernetics-feedback.v1 binding JUN-1250 stability, Ashby variety, JUN-1841 baseline rollback, and AWAI-4546 wellbecoming boundaries. Numeric fields that may be unmeasured are stored as strings.",
  primaryKeyPropertyApiName: "evaluationId",
  titlePropertyApiName: "evaluationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evaluationId: str(),
    schemaVersion: str(),
    policyVersion: str(),
    scope: str(),
    initiativeScope: str(),
    loopId: str(),
    contractId: str(),
    vsmLayer: str(),
    actorLayer: str(),
    decision: str(),
    observedAt: ts(),
    evaluatedAt: ts(),
    target: str(),
    measured: str(),
    error: str(),
    delaySteps: str(),
    loopGain: str(),
    stabilityStatus: str(),
    stabilityProduct: str(),
    varietyStatus: str(),
    rewardGovernanceStatus: str(),
    revertedToBaseline: bool(),
    wellbecomingBoundaryStatus: str(),
    proposedDelta: dbl(),
    proposedWipOrRate: str(),
    maxStartsProposal: int(),
    maxStartsWhenHeld: int(),
    nextActuating: bool(),
    requiresOwner: bool(),
    preserveValidTrees: bool(),
    proposalOnly: bool(),
    grantsAuthority: bool(),
    dataEqualsAuthority: bool(),
    unmeasuredFieldsJson: str(),
    reasonsJson: str(),
    inputsDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAdapterConsumesFixture = defineLink({
  apiName: "adapterConsumesFixture",
  one: {
    object: objAdapterTarget,
    metadata: {
      apiName: "consumedFixtures",
      displayName: "consumedFixtures",
      pluralDisplayName: "consumedFixtures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiSceneFixture,
    metadata: {
      apiName: "consumingAdapters",
      displayName: "consumingAdapters",
      pluralDisplayName: "consumingAdapters",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "adapterId",
});

export const linkContractGovernsAdapter = defineLink({
  apiName: "contractGovernsAdapter",
  one: {
    object: objKamiContractArtifact,
    metadata: {
      apiName: "governingContracts",
      displayName: "governingContracts",
      pluralDisplayName: "governingContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdapterTarget,
    metadata: {
      apiName: "governedAdapters",
      displayName: "governedAdapters",
      pluralDisplayName: "governedAdapters",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contractId",
});

export const linkAdrGovernsModule = defineLink({
  apiName: "adrGovernsModule",
  one: {
    object: objKamiArchitectureDecision,
    metadata: {
      apiName: "governingDecisions",
      displayName: "governingDecisions",
      pluralDisplayName: "governingDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiContractArtifact,
    metadata: {
      apiName: "governedArtifacts",
      displayName: "governedArtifacts",
      pluralDisplayName: "governedArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "adrId",
});

export const linkMigrationEntryTracksFixture = defineLink({
  apiName: "migrationEntryTracksFixture",
  one: {
    object: objKamiMigrationLedgerEntry,
    metadata: {
      apiName: "trackedFixtures",
      displayName: "trackedFixtures",
      pluralDisplayName: "trackedFixtures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiSceneFixture,
    metadata: {
      apiName: "trackingEntries",
      displayName: "trackingEntries",
      pluralDisplayName: "trackingEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const linkGameScriptUsesContract = defineLink({
  apiName: "gameScriptUsesContract",
  one: {
    object: objKamiGameScript,
    metadata: {
      apiName: "usedContracts",
      displayName: "usedContracts",
      pluralDisplayName: "usedContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiContractArtifact,
    metadata: {
      apiName: "referencingScripts",
      displayName: "referencingScripts",
      pluralDisplayName: "referencingScripts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scriptId",
});

export const linkContractGovernsCyberneticsLoop = defineLink({
  apiName: "contractGovernsCyberneticsLoop",
  one: {
    object: objKamiContractArtifact,
    metadata: {
      apiName: "cyberneticsFeedbackLoops",
      displayName: "cyberneticsFeedbackLoops",
      pluralDisplayName: "cyberneticsFeedbackLoops",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCyberneticsFeedbackLoop,
    metadata: {
      apiName: "governedContract",
      displayName: "governedContract",
      pluralDisplayName: "governedContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contractId",
});

export const linkCyberneticsLoopHasEvaluation = defineLink({
  apiName: "cyberneticsLoopHasEvaluation",
  one: {
    object: objCyberneticsFeedbackLoop,
    metadata: {
      apiName: "cyberneticsEvaluations",
      displayName: "cyberneticsEvaluations",
      pluralDisplayName: "cyberneticsEvaluations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCyberneticsFeedbackEvaluation,
    metadata: {
      apiName: "feedbackLoop",
      displayName: "feedbackLoop",
      pluralDisplayName: "feedbackLoop",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "loopId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kamiEngineOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kamiEngineOntologyGovernedRecords",
      displayName: "kamiEngineOntologyGovernedRecords",
      pluralDisplayName: "kamiEngineOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiSceneFixture,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kamiEngineOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kamiEngineOntologyDomainItems",
      displayName: "kamiEngineOntologyDomainItems",
      pluralDisplayName: "kamiEngineOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiSceneFixture,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAdapterTarget = defineCreateObjectAction({
  objectType: objAdapterTarget,
  apiName: "register-adapter-target",
  displayName: "Register Adapter Target",
  description: "Register a new native or backend adapter target in the adapter registry, specifying backend type and external repository reference.",
  status: "active",
  parameterConfiguration: {
    adapterId: reqStr(),
    adapterName: reqStr(),
    backendType: reqStr(),
    repositoryRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyContractConsistency = defineCreateObjectAction({
  objectType: objKamiContractArtifact,
  apiName: "verify-contract-consistency",
  displayName: "Verify Contract Consistency",
  description: "Run scripts/wit_test.cljk to check that the EDN IDL, generated WIT, and kami-clj builtin host import map agree, updating the isConsistent flag.",
  status: "active",
  parameterConfiguration: {
    contractId: reqStr(),
    contractPath: reqStr(),
    contractType: reqStr(),
    isConsistent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteMigrationPhase = defineCreateObjectAction({
  objectType: objKamiMigrationLedgerEntry,
  apiName: "promote-migration-phase",
  displayName: "Promote Migration Phase",
  description: "Advance a migration ledger entry to the next phase (planned → in-progress → verified → complete) after evidence verification.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    sourceModule: reqStr(),
    targetModule: reqStr(),
    migrationPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMarkFixtureParityTested = defineCreateObjectAction({
  objectType: objKamiSceneFixture,
  apiName: "mark-fixture-parity-tested",
  displayName: "Mark Fixture Parity Tested",
  description: "Flag a scene fixture as parity-tested after it passes cross-platform validation across WebGPU, CLJ-JVM, and WASM targets.",
  status: "active",
  parameterConfiguration: {
    fixtureId: reqStr(),
    fixturePath: reqStr(),
    format: reqStr(),
    isParityTested: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecateArchitectureDecision = defineCreateObjectAction({
  objectType: objKamiArchitectureDecision,
  apiName: "deprecate-architecture-decision",
  displayName: "Deprecate Architecture Decision",
  description: "Mark an ADR as deprecated or superseded when a newer decision replaces it, recording the replacement relationship.",
  status: "active",
  parameterConfiguration: {
    adrId: reqStr(),
    adrTitle: reqStr(),
    decisionStatus: reqStr(),
    affectedModules: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCyberneticsFeedbackEvaluation = defineCreateObjectAction({
  objectType: objCyberneticsFeedbackEvaluation,
  apiName: "record-cybernetics-feedback-evaluation",
  displayName: "Record Cybernetics Feedback Evaluation",
  description: "Record a strictly proposal-only cybernetics negative-feedback evaluation under awai.cybernetics-feedback.v1 (grantsAuthority: false, dataEqualsAuthority: false, maxStartsWhenHeld: 0).",
  status: "active",
  parameterConfiguration: {
    evaluationId: reqStr(),
    schemaVersion: reqChoice(["awai.cybernetics-feedback.v1"]),
    policyVersion: reqStr(),
    scope: reqStr(),
    initiativeScope: reqStr(),
    loopId: reqStr(),
    contractId: reqStr(),
    vsmLayer: reqChoice(["S1-3-operational", "S4-policy-design", "S5-owner-gate"]),
    actorLayer: reqChoice(["S1-3-operational", "S4-policy-design", "S5-owner-gate"]),
    decision: reqChoice(["propose-adjust", "no-op-deadband", "hold", "revert-baseline", "fail-closed-block"]),
    observedAt: reqTs(),
    evaluatedAt: reqTs(),
    target: reqStr(),
    measured: reqStr(),
    error: reqStr(),
    delaySteps: reqStr(),
    loopGain: reqStr(),
    stabilityStatus: reqChoice(["stable", "unverified", "unstable-sign", "oscillation-risk"]),
    stabilityProduct: reqStr(),
    varietyStatus: reqChoice(["sufficient", "insufficient-variety", "unverified"]),
    rewardGovernanceStatus: reqChoice(["keep-baseline", "adopt-trial", "revert-baseline"]),
    revertedToBaseline: reqBool(),
    wellbecomingBoundaryStatus: reqChoice(["not-applicable", "compliant", "violated"]),
    proposedDelta: reqDbl(),
    proposedWipOrRate: reqStr(),
    maxStartsProposal: reqInt(),
    maxStartsWhenHeld: reqInt(),
    nextActuating: reqBool(),
    requiresOwner: reqBool(),
    preserveValidTrees: reqBool(),
    proposalOnly: reqBool(),
    grantsAuthority: reqBool(),
    dataEqualsAuthority: reqBool(),
    unmeasuredFieldsJson: reqStr(),
    reasonsJson: reqStr(),
    inputsDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
