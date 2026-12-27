<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# kotoba-lang/kami-engine — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.kotoba-lang-kami-engine-v1`
- **Display Name**: Kami Engine Asset & Contract Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kamiEngineOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kamiEngineOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 126 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (8)
- `KamiSceneFixture` (PK: `fixtureId`) — An EDN/YAML/URDF scene fixture used by Kami physics, rendering, or robotics subsystems for simulation and parity testing.
- `AdapterTarget` (PK: `adapterId`) — A native or backend runtime target registered in docs/adapter-registry.edn, owned by an external adapter repository.
- `KamiContractArtifact` (PK: `contractId`) — A WIT interface contract, EDN IDL, or CLJC host-import-map artifact that defines the host interface surface between Kami modules.
- `KamiGameScript` (PK: `scriptId`) — A CLJK Clojure-WASM game-scripting artifact used by kami-clj-play or hermes automation profiles.
- `KamiArchitectureDecision` (PK: `adrId`) — An ADR (Architecture Decision Record) in 90-docs/adr/ governing engine design, compatibility, or migration policy.
- `KamiMigrationLedgerEntry` (PK: `ledgerEntryId`) — A single entry in docs/migration-ledger.json tracking a port-rewrite or cross-platform migration step.
- `CyberneticsFeedbackLoop` (PK: `loopId`) — Proposal-only feedback-loop configuration governed under `awai.cybernetics-feedback.v1` (`JUN-1876` / `KOTOBA-1101`).
- `CyberneticsFeedbackEvaluation` (PK: `evaluationId`) — Proposal-only negative-feedback evaluation (`osdk/cybernetics-feedback.mts`, `grantsAuthority: false`, `dataEqualsAuthority: false`, `maxStartsWhenHeld: 0`) binding `JUN-1250` stability, Ashby variety, `JUN-1841` baseline rollback, and `AWAI-4546` wellbecoming boundaries.
