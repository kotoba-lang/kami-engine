import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deprecateArchitectureDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adrId: {
      displayName: 'AdrId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    adrTitle: {
      displayName: 'AdrTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    affectedModules: {
      displayName: 'AffectedModules';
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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    decisionStatus: {
      displayName: 'DecisionStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isSuperseded: {
      displayName: 'IsSuperseded';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Mark an ADR as deprecated or superseded when a newer decision replaces it, recording the replacement relationship.
   */
  export interface Params {
    readonly adrId: ActionParam.PrimitiveType<'string'>;

    readonly adrTitle: ActionParam.PrimitiveType<'string'>;

    readonly affectedModules: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly decisionStatus: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuperseded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an ADR as deprecated or superseded when a newer decision replaces it, recording the replacement relationship.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deprecateArchitectureDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deprecateArchitectureDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an ADR as deprecated or superseded when a newer decision replaces it, recording the replacement relationship.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adrId
 * @param {ActionParam.PrimitiveType<"string">} adrTitle
 * @param {ActionParam.PrimitiveType<"string">} affectedModules
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decidedAt]
 * @param {ActionParam.PrimitiveType<"string">} decisionStatus
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuperseded]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deprecateArchitectureDecision extends ActionDefinition<deprecateArchitectureDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deprecateArchitectureDecision';
    description: 'Mark an ADR as deprecated or superseded when a newer decision replaces it, recording the replacement relationship.';
    displayName: 'Deprecate Architecture Decision';
    modifiedEntities: {
      KamiArchitectureDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: deprecateArchitectureDecision.ParamsDefinition;
    rid: 'ri.action.deprecate-architecture-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deprecate-architecture-decision';

    signatures: deprecateArchitectureDecision.Signatures;
  };
  apiName: 'deprecateArchitectureDecision';
  type: 'action';
  unsanitizedApiName: 'deprecate-architecture-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const deprecateArchitectureDecision: deprecateArchitectureDecision = {
  apiName: 'deprecateArchitectureDecision',
  type: 'action',
  unsanitizedApiName: 'deprecate-architecture-decision',
  osdkMetadata: $osdkMetadata,
};
