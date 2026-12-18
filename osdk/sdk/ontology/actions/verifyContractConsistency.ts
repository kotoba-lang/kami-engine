import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyContractConsistency {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adrId: {
      displayName: 'AdrId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contractId: {
      displayName: 'ContractId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractPath: {
      displayName: 'ContractPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractType: {
      displayName: 'ContractType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isConsistent: {
      displayName: 'IsConsistent';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastVerified: {
      displayName: 'LastVerified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scriptId: {
      displayName: 'ScriptId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Run scripts/wit_test.cljk to check that the EDN IDL, generated WIT, and kami-clj builtin host import map agree, updating the isConsistent flag.
   */
  export interface Params {
    readonly adrId?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contractId: ActionParam.PrimitiveType<'string'>;

    readonly contractPath: ActionParam.PrimitiveType<'string'>;

    readonly contractType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConsistent: ActionParam.PrimitiveType<'boolean'>;

    readonly lastVerified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scriptId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run scripts/wit_test.cljk to check that the EDN IDL, generated WIT, and kami-clj builtin host import map agree, updating the isConsistent flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyContractConsistency.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyContractConsistency.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run scripts/wit_test.cljk to check that the EDN IDL, generated WIT, and kami-clj builtin host import map agree, updating the isConsistent flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [adrId]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} contractId
 * @param {ActionParam.PrimitiveType<"string">} contractPath
 * @param {ActionParam.PrimitiveType<"string">} contractType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isConsistent
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerified]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [scriptId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyContractConsistency extends ActionDefinition<verifyContractConsistency.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyContractConsistency';
    description: 'Run scripts/wit_test.cljk to check that the EDN IDL, generated WIT, and kami-clj builtin host import map agree, updating the isConsistent flag.';
    displayName: 'Verify Contract Consistency';
    modifiedEntities: {
      KamiContractArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyContractConsistency.ParamsDefinition;
    rid: 'ri.action.verify-contract-consistency';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-contract-consistency';

    signatures: verifyContractConsistency.Signatures;
  };
  apiName: 'verifyContractConsistency';
  type: 'action';
  unsanitizedApiName: 'verify-contract-consistency';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyContractConsistency: verifyContractConsistency = {
  apiName: 'verifyContractConsistency',
  type: 'action',
  unsanitizedApiName: 'verify-contract-consistency',
  osdkMetadata: $osdkMetadata,
};
