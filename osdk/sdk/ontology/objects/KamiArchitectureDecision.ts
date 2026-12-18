import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KamiContractArtifact } from './KamiContractArtifact.js';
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

export namespace KamiArchitectureDecision {
  export type PropertyKeys =
    | 'adrId'
    | 'adrTitle'
    | 'affectedModules'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'decidedAt'
    | 'decisionStatus'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSuperseded'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingDecisions: KamiContractArtifact.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdrId'
     */
    readonly adrId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AdrTitle'
     */
    readonly adrTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AffectedModules'
     */
    readonly affectedModules: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecidedAt'
     */
    readonly decidedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionStatus'
     */
    readonly decisionStatus: $PropType['string'] | undefined;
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
     *   display name: 'IsSuperseded'
     */
    readonly isSuperseded: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KamiArchitectureDecision, KamiArchitectureDecision.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KamiArchitectureDecision.Props = keyof KamiArchitectureDecision.Props,
  > = $Osdk.Instance<KamiArchitectureDecision, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KamiArchitectureDecision.Props = keyof KamiArchitectureDecision.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KamiArchitectureDecision extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KamiArchitectureDecision';
  primaryKeyApiName: 'adrId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KamiArchitectureDecision.ObjectSet;
    props: KamiArchitectureDecision.Props;
    linksType: KamiArchitectureDecision.Links;
    strictProps: KamiArchitectureDecision.StrictProps;
    requiredProps: 'adrId';
    apiName: 'KamiArchitectureDecision';
    description: 'An ADR (Architecture Decision Record) in 90-docs/adr/ governing engine design, compatibility, or migration policy.';
    displayName: 'Architecture Decision';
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
      governingDecisions: $ObjectMetadata.Link<KamiContractArtifact, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'adrId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdrId'
       */
      adrId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AdrTitle'
       */
      adrTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AffectedModules'
       */
      affectedModules: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecidedAt'
       */
      decidedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionStatus'
       */
      decisionStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsSuperseded'
       */
      isSuperseded: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.KamiArchitectureDecision';
    status: 'ACTIVE';
    titleProperty: 'adrId';
    type: 'object';
    visibility: undefined;
  };
}

export const KamiArchitectureDecision = {
  type: 'object',
  apiName: 'KamiArchitectureDecision',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'adrId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KamiArchitectureDecision',
  },
} satisfies KamiArchitectureDecision & { internalDoNotUseMetadata: { rid: string } } as KamiArchitectureDecision;
