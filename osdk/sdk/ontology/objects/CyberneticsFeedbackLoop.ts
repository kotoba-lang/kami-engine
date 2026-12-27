import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KamiContractArtifact } from './KamiContractArtifact.js';
import type { CyberneticsFeedbackEvaluation } from './CyberneticsFeedbackEvaluation.js';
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

export namespace CyberneticsFeedbackLoop {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'contractId'
    | 'createdAt'
    | 'dampingFactor'
    | 'dataEqualsAuthority'
    | 'deadband'
    | 'delaySteps'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'grantsAuthority'
    | 'hysteresisBand'
    | 'initiativeScope'
    | 'loopGain'
    | 'loopId'
    | 'maxStartsWhenHeld'
    | 'maxStepDelta'
    | 'maxWipOrRate'
    | 'meadowsBand'
    | 'minWipOrRate'
    | 'ontologyVerificationState'
    | 'polarity'
    | 'proposalOnly'
    | 'repositoryAnchorId'
    | 'schemaVersion'
    | 'updatedAt'
    | 'validationDigest'
    | 'vsmLayer';

  export interface Links {
    readonly cyberneticsEvaluations: CyberneticsFeedbackEvaluation.ObjectSet;
    readonly governedContract: $SingleLinkAccessor<KamiContractArtifact>;
  }

  export interface Props {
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
     *   display name: 'DampingFactor'
     */
    readonly dampingFactor: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DataEqualsAuthority'
     */
    readonly dataEqualsAuthority: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Deadband'
     */
    readonly deadband: $PropType['double'] | undefined;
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
     *   display name: 'HysteresisBand'
     */
    readonly hysteresisBand: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InitiativeScope'
     */
    readonly initiativeScope: $PropType['string'] | undefined;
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
    readonly loopId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MaxStartsWhenHeld'
     */
    readonly maxStartsWhenHeld: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxStepDelta'
     */
    readonly maxStepDelta: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxWipOrRate'
     */
    readonly maxWipOrRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeadowsBand'
     */
    readonly meadowsBand: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MinWipOrRate'
     */
    readonly minWipOrRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Polarity'
     */
    readonly polarity: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalOnly'
     */
    readonly proposalOnly: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemaVersion'
     */
    readonly schemaVersion: $PropType['string'] | undefined;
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
     *   display name: 'VsmLayer'
     */
    readonly vsmLayer: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CyberneticsFeedbackLoop, CyberneticsFeedbackLoop.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CyberneticsFeedbackLoop.Props = keyof CyberneticsFeedbackLoop.Props,
  > = $Osdk.Instance<CyberneticsFeedbackLoop, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CyberneticsFeedbackLoop.Props = keyof CyberneticsFeedbackLoop.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CyberneticsFeedbackLoop extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CyberneticsFeedbackLoop';
  primaryKeyApiName: 'loopId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CyberneticsFeedbackLoop.ObjectSet;
    props: CyberneticsFeedbackLoop.Props;
    linksType: CyberneticsFeedbackLoop.Links;
    strictProps: CyberneticsFeedbackLoop.StrictProps;
    requiredProps: 'loopId';
    apiName: 'CyberneticsFeedbackLoop';
    description: 'Proposal-only feedback-loop configuration governed under awai.cybernetics-feedback.v1 (JUN-1876 / KOTOBA-1101). Data != Authority; grants no execution authority.';
    displayName: 'Cybernetics Feedback Loop';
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
      cyberneticsEvaluations: $ObjectMetadata.Link<CyberneticsFeedbackEvaluation, true>;
      governedContract: $ObjectMetadata.Link<KamiContractArtifact, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'loopId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'DampingFactor'
       */
      dampingFactor: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DataEqualsAuthority'
       */
      dataEqualsAuthority: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Deadband'
       */
      deadband: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'HysteresisBand'
       */
      hysteresisBand: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InitiativeScope'
       */
      initiativeScope: $PropertyDef<'string', 'nullable', 'single'>;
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
      loopId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxStartsWhenHeld'
       */
      maxStartsWhenHeld: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxStepDelta'
       */
      maxStepDelta: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxWipOrRate'
       */
      maxWipOrRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeadowsBand'
       */
      meadowsBand: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MinWipOrRate'
       */
      minWipOrRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Polarity'
       */
      polarity: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalOnly'
       */
      proposalOnly: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemaVersion'
       */
      schemaVersion: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'VsmLayer'
       */
      vsmLayer: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CyberneticsFeedbackLoop';
    status: 'ACTIVE';
    titleProperty: 'loopId';
    type: 'object';
    visibility: undefined;
  };
}

export const CyberneticsFeedbackLoop = {
  type: 'object',
  apiName: 'CyberneticsFeedbackLoop',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'loopId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CyberneticsFeedbackLoop',
  },
} satisfies CyberneticsFeedbackLoop & { internalDoNotUseMetadata: { rid: string } } as CyberneticsFeedbackLoop;
