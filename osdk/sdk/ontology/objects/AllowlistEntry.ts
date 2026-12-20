import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace AllowlistEntry {
  export type PropertyKeys =
    | 'addedAt'
    | 'allowlistEntryId'
    | 'asset'
    | 'evidenceRef'
    | 'executionEnabled'
    | 'kind'
    | 'requiresOwner'
    | 'status'
    | 'venueId';

  export type Links = {};

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AddedAt'
     */
    readonly addedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AllowlistEntryId'
     */
    readonly allowlistEntryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Asset'
     */
    readonly asset: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceRef'
     */
    readonly evidenceRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionEnabled'
     */
    readonly executionEnabled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Kind'
     */
    readonly kind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresOwner'
     */
    readonly requiresOwner: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VenueId'
     */
    readonly venueId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AllowlistEntry, AllowlistEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AllowlistEntry.Props = keyof AllowlistEntry.Props,
  > = $Osdk.Instance<AllowlistEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AllowlistEntry.Props = keyof AllowlistEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AllowlistEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AllowlistEntry';
  primaryKeyApiName: 'allowlistEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AllowlistEntry.ObjectSet;
    props: AllowlistEntry.Props;
    linksType: AllowlistEntry.Links;
    strictProps: AllowlistEntry.StrictProps;
    requiredProps: 'allowlistEntryId';
    apiName: 'AllowlistEntry';
    description: 'Phase B venue or asset allowlist entry. Only entries with kind venue or asset and status active are usable; unknown venues or assets are denied.';
    displayName: 'Allowlist Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {};
    pluralDisplayName: '';
    primaryKeyApiName: 'allowlistEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AddedAt'
       */
      addedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AllowlistEntryId'
       */
      allowlistEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Asset'
       */
      asset: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceRef'
       */
      evidenceRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionEnabled'
       */
      executionEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Kind'
       */
      kind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresOwner'
       */
      requiresOwner: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VenueId'
       */
      venueId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AllowlistEntry';
    status: 'ACTIVE';
    titleProperty: 'allowlistEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const AllowlistEntry = {
  type: 'object',
  apiName: 'AllowlistEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'allowlistEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AllowlistEntry',
  },
} satisfies AllowlistEntry & { internalDoNotUseMetadata: { rid: string } } as AllowlistEntry;
