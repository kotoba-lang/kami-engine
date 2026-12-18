import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAdapterTarget {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adapterId: {
      displayName: 'AdapterId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    adapterName: {
      displayName: 'AdapterName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    backendType: {
      displayName: 'BackendType';
      multiplicity: false;
      nullable: false;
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
      nullable: true;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryRef: {
      displayName: 'RepositoryRef';
      multiplicity: false;
      nullable: false;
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
   * Register a new native or backend adapter target in the adapter registry, specifying backend type and external repository reference.
   */
  export interface Params {
    readonly adapterId: ActionParam.PrimitiveType<'string'>;

    readonly adapterName: ActionParam.PrimitiveType<'string'>;

    readonly backendType: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contractId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new native or backend adapter target in the adapter registry, specifying backend type and external repository reference.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAdapterTarget.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAdapterTarget.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new native or backend adapter target in the adapter registry, specifying backend type and external repository reference.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adapterId
 * @param {ActionParam.PrimitiveType<"string">} adapterName
 * @param {ActionParam.PrimitiveType<"string">} backendType
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [contractId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} repositoryRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAdapterTarget extends ActionDefinition<registerAdapterTarget.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAdapterTarget';
    description: 'Register a new native or backend adapter target in the adapter registry, specifying backend type and external repository reference.';
    displayName: 'Register Adapter Target';
    modifiedEntities: {
      AdapterTarget: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAdapterTarget.ParamsDefinition;
    rid: 'ri.action.register-adapter-target';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-adapter-target';

    signatures: registerAdapterTarget.Signatures;
  };
  apiName: 'registerAdapterTarget';
  type: 'action';
  unsanitizedApiName: 'register-adapter-target';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAdapterTarget: registerAdapterTarget = {
  apiName: 'registerAdapterTarget',
  type: 'action',
  unsanitizedApiName: 'register-adapter-target',
  osdkMetadata: $osdkMetadata,
};
