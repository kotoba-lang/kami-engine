import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KamiSceneFixture } from './KamiSceneFixture.js';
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

export namespace AdapterTarget {
  export type PropertyKeys =
    | 'adapterId'
    | 'adapterName'
    | 'backendType'
    | 'canonicalTargetId'
    | 'contractId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'ontologyVerificationState'
    | 'registeredAt'
    | 'repositoryAnchorId'
    | 'repositoryRef'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly consumedFixtures: KamiSceneFixture.ObjectSet;
    readonly governedAdapters: $SingleLinkAccessor<KamiContractArtifact>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdapterId'
     */
    readonly adapterId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AdapterName'
     */
    readonly adapterName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BackendType'
     */
    readonly backendType: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryRef'
     */
    readonly repositoryRef: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AdapterTarget, AdapterTarget.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdapterTarget.Props = keyof AdapterTarget.Props,
  > = $Osdk.Instance<AdapterTarget, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdapterTarget.Props = keyof AdapterTarget.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AdapterTarget extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AdapterTarget';
  primaryKeyApiName: 'adapterId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AdapterTarget.ObjectSet;
    props: AdapterTarget.Props;
    linksType: AdapterTarget.Links;
    strictProps: AdapterTarget.StrictProps;
    requiredProps: 'adapterId';
    apiName: 'AdapterTarget';
    description: 'A native or backend runtime target registered in docs/adapter-registry.edn, owned by an external adapter repository.';
    displayName: 'Adapter Target';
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
      consumedFixtures: $ObjectMetadata.Link<KamiSceneFixture, true>;
      governedAdapters: $ObjectMetadata.Link<KamiContractArtifact, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'adapterId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdapterId'
       */
      adapterId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AdapterName'
       */
      adapterName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BackendType'
       */
      backendType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryRef'
       */
      repositoryRef: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AdapterTarget';
    status: 'ACTIVE';
    titleProperty: 'adapterId';
    type: 'object';
    visibility: undefined;
  };
}

export const AdapterTarget = {
  type: 'object',
  apiName: 'AdapterTarget',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'adapterId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AdapterTarget',
  },
} satisfies AdapterTarget & { internalDoNotUseMetadata: { rid: string } } as AdapterTarget;
