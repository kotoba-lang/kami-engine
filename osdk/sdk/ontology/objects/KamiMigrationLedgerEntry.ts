import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KamiSceneFixture } from './KamiSceneFixture.js';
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

export namespace KamiMigrationLedgerEntry {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'completedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'ledgerEntryId'
    | 'migrationPhase'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'sourceModule'
    | 'targetModule'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly trackedFixtures: KamiSceneFixture.ObjectSet;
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
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LedgerEntryId'
     */
    readonly ledgerEntryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MigrationPhase'
     */
    readonly migrationPhase: $PropType['string'] | undefined;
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
     *   display name: 'SourceModule'
     */
    readonly sourceModule: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetModule'
     */
    readonly targetModule: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<KamiMigrationLedgerEntry, KamiMigrationLedgerEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KamiMigrationLedgerEntry.Props = keyof KamiMigrationLedgerEntry.Props,
  > = $Osdk.Instance<KamiMigrationLedgerEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KamiMigrationLedgerEntry.Props = keyof KamiMigrationLedgerEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KamiMigrationLedgerEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KamiMigrationLedgerEntry';
  primaryKeyApiName: 'ledgerEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KamiMigrationLedgerEntry.ObjectSet;
    props: KamiMigrationLedgerEntry.Props;
    linksType: KamiMigrationLedgerEntry.Links;
    strictProps: KamiMigrationLedgerEntry.StrictProps;
    requiredProps: 'ledgerEntryId';
    apiName: 'KamiMigrationLedgerEntry';
    description: 'A single entry in docs/migration-ledger.json tracking a port-rewrite or cross-platform migration step.';
    displayName: 'Migration Ledger Entry';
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
      trackedFixtures: $ObjectMetadata.Link<KamiSceneFixture, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'ledgerEntryId';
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
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LedgerEntryId'
       */
      ledgerEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MigrationPhase'
       */
      migrationPhase: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'SourceModule'
       */
      sourceModule: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetModule'
       */
      targetModule: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.KamiMigrationLedgerEntry';
    status: 'ACTIVE';
    titleProperty: 'ledgerEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const KamiMigrationLedgerEntry = {
  type: 'object',
  apiName: 'KamiMigrationLedgerEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'ledgerEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KamiMigrationLedgerEntry',
  },
} satisfies KamiMigrationLedgerEntry & { internalDoNotUseMetadata: { rid: string } } as KamiMigrationLedgerEntry;
