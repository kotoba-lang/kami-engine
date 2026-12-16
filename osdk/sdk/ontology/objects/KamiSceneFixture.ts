import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AdapterTarget } from './AdapterTarget.js';
import type { KamiMigrationLedgerEntry } from './KamiMigrationLedgerEntry.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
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

export namespace KamiSceneFixture {
  export type PropertyKeys =
    | 'adapterId'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fixtureId'
    | 'fixturePath'
    | 'format'
    | 'governanceStatus'
    | 'isParityTested'
    | 'lastModified'
    | 'ledgerEntryId'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly consumingAdapters: $SingleLinkAccessor<AdapterTarget>;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
    readonly trackingEntries: $SingleLinkAccessor<KamiMigrationLedgerEntry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdapterId'
     */
    readonly adapterId: $PropType['string'] | undefined;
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
     *   display name: 'FixtureId'
     */
    readonly fixtureId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FixturePath'
     */
    readonly fixturePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Format'
     */
    readonly format: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsParityTested'
     */
    readonly isParityTested: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModified'
     */
    readonly lastModified: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LedgerEntryId'
     */
    readonly ledgerEntryId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<KamiSceneFixture, KamiSceneFixture.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KamiSceneFixture.Props = keyof KamiSceneFixture.Props,
  > = $Osdk.Instance<KamiSceneFixture, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KamiSceneFixture.Props = keyof KamiSceneFixture.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KamiSceneFixture extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KamiSceneFixture';
  primaryKeyApiName: 'fixtureId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KamiSceneFixture.ObjectSet;
    props: KamiSceneFixture.Props;
    linksType: KamiSceneFixture.Links;
    strictProps: KamiSceneFixture.StrictProps;
    requiredProps: 'fixtureId';
    apiName: 'KamiSceneFixture';
    description: 'An EDN/YAML/URDF scene fixture used by Kami physics, rendering, or robotics subsystems for simulation and parity testing.';
    displayName: 'Scene Fixture';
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
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      consumingAdapters: $ObjectMetadata.Link<AdapterTarget, false>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
      trackingEntries: $ObjectMetadata.Link<KamiMigrationLedgerEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'fixtureId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdapterId'
       */
      adapterId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FixtureId'
       */
      fixtureId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FixturePath'
       */
      fixturePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Format'
       */
      format: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsParityTested'
       */
      isParityTested: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModified'
       */
      lastModified: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LedgerEntryId'
       */
      ledgerEntryId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.KamiSceneFixture';
    status: 'ACTIVE';
    titleProperty: 'fixtureId';
    type: 'object';
    visibility: undefined;
  };
}

export const KamiSceneFixture = {
  type: 'object',
  apiName: 'KamiSceneFixture',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'fixtureId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KamiSceneFixture',
  },
} satisfies KamiSceneFixture & { internalDoNotUseMetadata: { rid: string } } as KamiSceneFixture;
