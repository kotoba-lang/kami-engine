export {
  deprecateArchitectureDecision,
  markFixtureParityTested,
  promoteMigrationPhase,
  recordCyberneticsFeedbackEvaluation,
  registerAdapterTarget,
  verifyContractConsistency,
} from './ontology/actions.js';
export * as $Actions from './ontology/actions.js';
export {} from './ontology/agents.js';
export * as $Agents from './ontology/agents.js';
export { DomainGovernedArtifact } from './ontology/interfaces.js';
export * as $Interfaces from './ontology/interfaces.js';
export {
  AdapterTarget,
  CyberneticsFeedbackEvaluation,
  CyberneticsFeedbackLoop,
  RepositoryAnchor,
  KamiArchitectureDecision,
  KamiContractArtifact,
  KamiGameScript,
  KamiMigrationLedgerEntry,
  KamiSceneFixture,
  SekaiShushuDomain,
} from './ontology/objects.js';
export * as $Objects from './ontology/objects.js';
export {} from './ontology/queries.js';
export * as $Queries from './ontology/queries.js';
export { $osdkMetadata } from './OntologyMetadata.js';
export { $branch, $ontologyRid } from './OntologyMetadata.js';
