import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DonationIntake } from './DonationIntake.js';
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

export namespace RevenueAllocation {
  export type PropertyKeys =
    | 'allocatedAt'
    | 'allocationId'
    | 'amount'
    | 'asset'
    | 'executionEnabled'
    | 'intakeId'
    | 'liveRail'
    | 'purpose'
    | 'receiptCid'
    | 'requiresOwner'
    | 'status';

  export interface Links {
    readonly intake: $SingleLinkAccessor<DonationIntake>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllocatedAt'
     */
    readonly allocatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AllocationId'
     */
    readonly allocationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Amount'
     */
    readonly amount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Asset'
     */
    readonly asset: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionEnabled'
     */
    readonly executionEnabled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeId'
     */
    readonly intakeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LiveRail'
     */
    readonly liveRail: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Purpose'
     */
    readonly purpose: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceiptCid'
     */
    readonly receiptCid: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RevenueAllocation, RevenueAllocation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RevenueAllocation.Props = keyof RevenueAllocation.Props,
  > = $Osdk.Instance<RevenueAllocation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RevenueAllocation.Props = keyof RevenueAllocation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RevenueAllocation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RevenueAllocation';
  primaryKeyApiName: 'allocationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RevenueAllocation.ObjectSet;
    props: RevenueAllocation.Props;
    linksType: RevenueAllocation.Links;
    strictProps: RevenueAllocation.StrictProps;
    requiredProps: 'allocationId';
    apiName: 'RevenueAllocation';
    description: 'ADR 0033 allocation of a donation receipt to running cost or relief pool. Intake total must equal allocation total for a net-zero check.';
    displayName: 'Revenue Allocation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      intake: $ObjectMetadata.Link<DonationIntake, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'allocationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllocatedAt'
       */
      allocatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AllocationId'
       */
      allocationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Amount'
       */
      amount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Asset'
       */
      asset: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionEnabled'
       */
      executionEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeId'
       */
      intakeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LiveRail'
       */
      liveRail: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Purpose'
       */
      purpose: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceiptCid'
       */
      receiptCid: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.RevenueAllocation';
    status: 'ACTIVE';
    titleProperty: 'allocationId';
    type: 'object';
    visibility: undefined;
  };
}

export const RevenueAllocation = {
  type: 'object',
  apiName: 'RevenueAllocation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'allocationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RevenueAllocation',
  },
} satisfies RevenueAllocation & { internalDoNotUseMetadata: { rid: string } } as RevenueAllocation;
