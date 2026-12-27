export const REPO_FULL_NAME = "kotoba-lang/kami-engine" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.kotoba-lang-kami-engine-v1" as const;
export const ONTOLOGY_NAMESPACE = "kotoba.lang.kamiengineontology" as const;
export const ONTOLOGY_API_NAME = "kotobaLangKamiEngine" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kami Engine Asset & Contract Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the Kotoba/CLJ/EDN/WIT asset and contract repository for the Kami engine family, covering scene fixtures, adapter targets, physics contracts, and CLJC game-scripting artifacts." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kamiEngineOntologyToRepositoryAnchor",
    "fromObject": "KamiSceneFixture",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kamiEngineOntologyToCanonicalParent",
    "fromObject": "KamiSceneFixture",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 126 as const;
export const SDK_PACKAGE_NAME = "@itonami/kami-engine-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;
export const CYBERNETICS_FEEDBACK_SCHEMA = "awai.cybernetics-feedback.v1" as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KamiSceneFixture": "fixtureId",
  "AdapterTarget": "adapterId",
  "KamiContractArtifact": "contractId",
  "KamiGameScript": "scriptId",
  "KamiArchitectureDecision": "adrId",
  "KamiMigrationLedgerEntry": "ledgerEntryId",
  "CyberneticsFeedbackLoop": "loopId",
  "CyberneticsFeedbackEvaluation": "evaluationId"
} as const;
export const ACTION_BINDINGS = {
  "register-adapter-target": {
    "objectType": "AdapterTarget",
    "primaryKey": "adapterId"
  },
  "verify-contract-consistency": {
    "objectType": "KamiContractArtifact",
    "primaryKey": "contractId"
  },
  "promote-migration-phase": {
    "objectType": "KamiMigrationLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "mark-fixture-parity-tested": {
    "objectType": "KamiSceneFixture",
    "primaryKey": "fixtureId"
  },
  "deprecate-architecture-decision": {
    "objectType": "KamiArchitectureDecision",
    "primaryKey": "adrId"
  },
  "record-cybernetics-feedback-evaluation": {
    "objectType": "CyberneticsFeedbackEvaluation",
    "primaryKey": "evaluationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
