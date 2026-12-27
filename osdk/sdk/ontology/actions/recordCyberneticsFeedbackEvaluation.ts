import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCyberneticsFeedbackEvaluation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorLayer: {
      displayName: 'ActorLayer';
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
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataEqualsAuthority: {
      displayName: 'DataEqualsAuthority';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    decision: {
      displayName: 'Decision';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    delaySteps: {
      displayName: 'DelaySteps';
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
    error: {
      displayName: 'Error';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    evaluationId: {
      displayName: 'EvaluationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    grantsAuthority: {
      displayName: 'GrantsAuthority';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    initiativeScope: {
      displayName: 'InitiativeScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inputsDigest: {
      displayName: 'InputsDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loopGain: {
      displayName: 'LoopGain';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loopId: {
      displayName: 'LoopId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maxStartsProposal: {
      displayName: 'MaxStartsProposal';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    maxStartsWhenHeld: {
      displayName: 'MaxStartsWhenHeld';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    measured: {
      displayName: 'Measured';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nextActuating: {
      displayName: 'NextActuating';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    policyVersion: {
      displayName: 'PolicyVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    preserveValidTrees: {
      displayName: 'PreserveValidTrees';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    proposalOnly: {
      displayName: 'ProposalOnly';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    proposedDelta: {
      displayName: 'ProposedDelta';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    proposedWipOrRate: {
      displayName: 'ProposedWipOrRate';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reasonsJson: {
      displayName: 'ReasonsJson';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresOwner: {
      displayName: 'RequiresOwner';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    revertedToBaseline: {
      displayName: 'RevertedToBaseline';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    rewardGovernanceStatus: {
      displayName: 'RewardGovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    schemaVersion: {
      displayName: 'SchemaVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scope: {
      displayName: 'Scope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stabilityProduct: {
      displayName: 'StabilityProduct';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stabilityStatus: {
      displayName: 'StabilityStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    target: {
      displayName: 'Target';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unmeasuredFieldsJson: {
      displayName: 'UnmeasuredFieldsJson';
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
    varietyStatus: {
      displayName: 'VarietyStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vsmLayer: {
      displayName: 'VsmLayer';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    wellbecomingBoundaryStatus: {
      displayName: 'WellbecomingBoundaryStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a strictly proposal-only cybernetics negative-feedback evaluation under awai.cybernetics-feedback.v1 (grantsAuthority: false, dataEqualsAuthority: false, maxStartsWhenHeld: 0).
   */
  export interface Params {
    readonly actorLayer: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contractId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataEqualsAuthority: ActionParam.PrimitiveType<'boolean'>;

    readonly decision: ActionParam.PrimitiveType<'string'>;

    readonly delaySteps: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly error: ActionParam.PrimitiveType<'string'>;

    readonly evaluatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly evaluationId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantsAuthority: ActionParam.PrimitiveType<'boolean'>;

    readonly initiativeScope: ActionParam.PrimitiveType<'string'>;

    readonly inputsDigest: ActionParam.PrimitiveType<'string'>;

    readonly loopGain: ActionParam.PrimitiveType<'string'>;

    readonly loopId: ActionParam.PrimitiveType<'string'>;

    readonly maxStartsProposal: ActionParam.PrimitiveType<'integer'>;

    readonly maxStartsWhenHeld: ActionParam.PrimitiveType<'integer'>;

    readonly measured: ActionParam.PrimitiveType<'string'>;

    readonly nextActuating: ActionParam.PrimitiveType<'boolean'>;

    readonly observedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly policyVersion: ActionParam.PrimitiveType<'string'>;

    readonly preserveValidTrees: ActionParam.PrimitiveType<'boolean'>;

    readonly proposalOnly: ActionParam.PrimitiveType<'boolean'>;

    readonly proposedDelta: ActionParam.PrimitiveType<'double'>;

    readonly proposedWipOrRate: ActionParam.PrimitiveType<'string'>;

    readonly reasonsJson: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresOwner: ActionParam.PrimitiveType<'boolean'>;

    readonly revertedToBaseline: ActionParam.PrimitiveType<'boolean'>;

    readonly rewardGovernanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly schemaVersion: ActionParam.PrimitiveType<'string'>;

    readonly scope: ActionParam.PrimitiveType<'string'>;

    readonly stabilityProduct: ActionParam.PrimitiveType<'string'>;

    readonly stabilityStatus: ActionParam.PrimitiveType<'string'>;

    readonly target: ActionParam.PrimitiveType<'string'>;

    readonly unmeasuredFieldsJson: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly varietyStatus: ActionParam.PrimitiveType<'string'>;

    readonly vsmLayer: ActionParam.PrimitiveType<'string'>;

    readonly wellbecomingBoundaryStatus: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a strictly proposal-only cybernetics negative-feedback evaluation under awai.cybernetics-feedback.v1 (grantsAuthority: false, dataEqualsAuthority: false, maxStartsWhenHeld: 0).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCyberneticsFeedbackEvaluation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCyberneticsFeedbackEvaluation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a strictly proposal-only cybernetics negative-feedback evaluation under awai.cybernetics-feedback.v1 (grantsAuthority: false, dataEqualsAuthority: false, maxStartsWhenHeld: 0).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorLayer
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} contractId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} dataEqualsAuthority
 * @param {ActionParam.PrimitiveType<"string">} decision
 * @param {ActionParam.PrimitiveType<"string">} delaySteps
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} error
 * @param {ActionParam.PrimitiveType<"timestamp">} evaluatedAt
 * @param {ActionParam.PrimitiveType<"string">} evaluationId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} grantsAuthority
 * @param {ActionParam.PrimitiveType<"string">} initiativeScope
 * @param {ActionParam.PrimitiveType<"string">} inputsDigest
 * @param {ActionParam.PrimitiveType<"string">} loopGain
 * @param {ActionParam.PrimitiveType<"string">} loopId
 * @param {ActionParam.PrimitiveType<"integer">} maxStartsProposal
 * @param {ActionParam.PrimitiveType<"integer">} maxStartsWhenHeld
 * @param {ActionParam.PrimitiveType<"string">} measured
 * @param {ActionParam.PrimitiveType<"boolean">} nextActuating
 * @param {ActionParam.PrimitiveType<"timestamp">} observedAt
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} policyVersion
 * @param {ActionParam.PrimitiveType<"boolean">} preserveValidTrees
 * @param {ActionParam.PrimitiveType<"boolean">} proposalOnly
 * @param {ActionParam.PrimitiveType<"double">} proposedDelta
 * @param {ActionParam.PrimitiveType<"string">} proposedWipOrRate
 * @param {ActionParam.PrimitiveType<"string">} reasonsJson
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} requiresOwner
 * @param {ActionParam.PrimitiveType<"boolean">} revertedToBaseline
 * @param {ActionParam.PrimitiveType<"string">} rewardGovernanceStatus
 * @param {ActionParam.PrimitiveType<"string">} schemaVersion
 * @param {ActionParam.PrimitiveType<"string">} scope
 * @param {ActionParam.PrimitiveType<"string">} stabilityProduct
 * @param {ActionParam.PrimitiveType<"string">} stabilityStatus
 * @param {ActionParam.PrimitiveType<"string">} target
 * @param {ActionParam.PrimitiveType<"string">} unmeasuredFieldsJson
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} varietyStatus
 * @param {ActionParam.PrimitiveType<"string">} vsmLayer
 * @param {ActionParam.PrimitiveType<"string">} wellbecomingBoundaryStatus
 */
export interface recordCyberneticsFeedbackEvaluation extends ActionDefinition<recordCyberneticsFeedbackEvaluation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCyberneticsFeedbackEvaluation';
    description: 'Record a strictly proposal-only cybernetics negative-feedback evaluation under awai.cybernetics-feedback.v1 (grantsAuthority: false, dataEqualsAuthority: false, maxStartsWhenHeld: 0).';
    displayName: 'Record Cybernetics Feedback Evaluation';
    modifiedEntities: {
      CyberneticsFeedbackEvaluation: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCyberneticsFeedbackEvaluation.ParamsDefinition;
    rid: 'ri.action.record-cybernetics-feedback-evaluation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-cybernetics-feedback-evaluation';

    signatures: recordCyberneticsFeedbackEvaluation.Signatures;
  };
  apiName: 'recordCyberneticsFeedbackEvaluation';
  type: 'action';
  unsanitizedApiName: 'record-cybernetics-feedback-evaluation';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCyberneticsFeedbackEvaluation: recordCyberneticsFeedbackEvaluation = {
  apiName: 'recordCyberneticsFeedbackEvaluation',
  type: 'action',
  unsanitizedApiName: 'record-cybernetics-feedback-evaluation',
  osdkMetadata: $osdkMetadata,
};
