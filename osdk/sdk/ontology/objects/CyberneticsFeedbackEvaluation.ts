import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CyberneticsFeedbackLoop } from './CyberneticsFeedbackLoop.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CyberneticsFeedbackEvaluation {
  export type PropertyKeys =
    | 'actorLayer'
    | 'canonicalTargetId'
    | 'contractId'
    | 'createdAt'
    | 'dataEqualsAuthority'
    | 'decision'
    | 'delaySteps'
    | 'egressPermitted'
    | 'error'
    | 'evaluatedAt'
    | 'evaluationId'
    | 'executionMode'
    | 'governanceStatus'
    | 'grantsAuthority'
    | 'initiativeScope'
    | 'inputsDigest'
    | 'loopGain'
    | 'loopId'
    | 'maxStartsProposal'
    | 'maxStartsWhenHeld'
    | 'measured'
    | 'nextActuating'
    | 'observedAt'
    | 'ontologyVerificationState'
    | 'policyVersion'
    | 'preserveValidTrees'
    | 'proposalOnly'
    | 'proposedDelta'
    | 'proposedWipOrRate'
    | 'reasonsJson'
    | 'repositoryAnchorId'
    | 'requiresOwner'
    | 'revertedToBaseline'
    | 'rewardGovernanceStatus'
    | 'schemaVersion'
    | 'scope'
    | 'stabilityProduct'
    | 'stabilityStatus'
    | 'target'
    | 'unmeasuredFieldsJson'
    | 'updatedAt'
    | 'validationDigest'
    | 'varietyStatus'
    | 'vsmLayer'
    | 'wellbecomingBoundaryStatus';

  export interface Links {
    readonly feedbackLoop: $SingleLinkAccessor<CyberneticsFeedbackLoop>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorLayer'
     */
    readonly actorLayer: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContractId'
     */
    readonly contractId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DataEqualsAuthority'
     */
    readonly dataEqualsAuthority: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Decision'
     */
    readonly decision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DelaySteps'
     */
    readonly delaySteps: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Error'
     */
    readonly error: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvaluatedAt'
     */
    readonly evaluatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvaluationId'
     */
    readonly evaluationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GrantsAuthority'
     */
    readonly grantsAuthority: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InitiativeScope'
     */
    readonly initiativeScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InputsDigest'
     */
    readonly inputsDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoopGain'
     */
    readonly loopGain: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoopId'
     */
    readonly loopId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxStartsProposal'
     */
    readonly maxStartsProposal: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxStartsWhenHeld'
     */
    readonly maxStartsWhenHeld: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Measured'
     */
    readonly measured: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NextActuating'
     */
    readonly nextActuating: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservedAt'
     */
    readonly observedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyVersion'
     */
    readonly policyVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PreserveValidTrees'
     */
    readonly preserveValidTrees: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalOnly'
     */
    readonly proposalOnly: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposedDelta'
     */
    readonly proposedDelta: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposedWipOrRate'
     */
    readonly proposedWipOrRate: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReasonsJson'
     */
    readonly reasonsJson: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresOwner'
     */
    readonly requiresOwner: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevertedToBaseline'
     */
    readonly revertedToBaseline: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RewardGovernanceStatus'
     */
    readonly rewardGovernanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemaVersion'
     */
    readonly schemaVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Scope'
     */
    readonly scope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StabilityProduct'
     */
    readonly stabilityProduct: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StabilityStatus'
     */
    readonly stabilityStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Target'
     */
    readonly target: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnmeasuredFieldsJson'
     */
    readonly unmeasuredFieldsJson: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VarietyStatus'
     */
    readonly varietyStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VsmLayer'
     */
    readonly vsmLayer: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WellbecomingBoundaryStatus'
     */
    readonly wellbecomingBoundaryStatus: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<
    CyberneticsFeedbackEvaluation,
    CyberneticsFeedbackEvaluation.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CyberneticsFeedbackEvaluation.Props = keyof CyberneticsFeedbackEvaluation.Props,
  > = $Osdk.Instance<CyberneticsFeedbackEvaluation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CyberneticsFeedbackEvaluation.Props = keyof CyberneticsFeedbackEvaluation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CyberneticsFeedbackEvaluation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CyberneticsFeedbackEvaluation';
  primaryKeyApiName: 'evaluationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CyberneticsFeedbackEvaluation.ObjectSet;
    props: CyberneticsFeedbackEvaluation.Props;
    linksType: CyberneticsFeedbackEvaluation.Links;
    strictProps: CyberneticsFeedbackEvaluation.StrictProps;
    requiredProps: 'evaluationId';
    apiName: 'CyberneticsFeedbackEvaluation';
    description: 'Proposal-only negative-feedback evaluation under awai.cybernetics-feedback.v1 binding JUN-1250 stability, Ashby variety, JUN-1841 baseline rollback, and AWAI-4546 wellbecoming boundaries. Numeric fields that may be unmeasured are stored as strings.';
    displayName: 'Cybernetics Feedback Evaluation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      feedbackLoop: $ObjectMetadata.Link<CyberneticsFeedbackLoop, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'evaluationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorLayer'
       */
      actorLayer: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractId'
       */
      contractId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DataEqualsAuthority'
       */
      dataEqualsAuthority: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Decision'
       */
      decision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DelaySteps'
       */
      delaySteps: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Error'
       */
      error: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvaluatedAt'
       */
      evaluatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvaluationId'
       */
      evaluationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GrantsAuthority'
       */
      grantsAuthority: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InitiativeScope'
       */
      initiativeScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InputsDigest'
       */
      inputsDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoopGain'
       */
      loopGain: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoopId'
       */
      loopId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxStartsProposal'
       */
      maxStartsProposal: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxStartsWhenHeld'
       */
      maxStartsWhenHeld: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Measured'
       */
      measured: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NextActuating'
       */
      nextActuating: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservedAt'
       */
      observedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyVersion'
       */
      policyVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PreserveValidTrees'
       */
      preserveValidTrees: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalOnly'
       */
      proposalOnly: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedDelta'
       */
      proposedDelta: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedWipOrRate'
       */
      proposedWipOrRate: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReasonsJson'
       */
      reasonsJson: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresOwner'
       */
      requiresOwner: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevertedToBaseline'
       */
      revertedToBaseline: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RewardGovernanceStatus'
       */
      rewardGovernanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemaVersion'
       */
      schemaVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Scope'
       */
      scope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StabilityProduct'
       */
      stabilityProduct: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StabilityStatus'
       */
      stabilityStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Target'
       */
      target: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnmeasuredFieldsJson'
       */
      unmeasuredFieldsJson: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VarietyStatus'
       */
      varietyStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VsmLayer'
       */
      vsmLayer: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WellbecomingBoundaryStatus'
       */
      wellbecomingBoundaryStatus: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CyberneticsFeedbackEvaluation';
    status: 'ACTIVE';
    titleProperty: 'evaluationId';
    type: 'object';
    visibility: undefined;
  };
}

export const CyberneticsFeedbackEvaluation = {
  type: 'object',
  apiName: 'CyberneticsFeedbackEvaluation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'evaluationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CyberneticsFeedbackEvaluation',
  },
} satisfies CyberneticsFeedbackEvaluation & {
  internalDoNotUseMetadata: { rid: string };
} as CyberneticsFeedbackEvaluation;
