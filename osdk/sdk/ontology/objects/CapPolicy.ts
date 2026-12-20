import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ActivationRequest } from './ActivationRequest.js';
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

export namespace CapPolicy {
  export type PropertyKeys =
    | 'capPolicyId'
    | 'currency'
    | 'dailyLimit'
    | 'effectiveFrom'
    | 'evidenceRef'
    | 'executionEnabled'
    | 'perTradeLimit'
    | 'requiresOwner'
    | 'reviewedAt'
    | 'status'
    | 'totalExposureLimit';

  export interface Links {
    readonly activationRequests: ActivationRequest.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CapPolicyId'
     */
    readonly capPolicyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Currency'
     */
    readonly currency: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DailyLimit'
     */
    readonly dailyLimit: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveFrom'
     */
    readonly effectiveFrom: $PropType['timestamp'] | undefined;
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
     *   display name: 'PerTradeLimit'
     */
    readonly perTradeLimit: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresOwner'
     */
    readonly requiresOwner: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewedAt'
     */
    readonly reviewedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalExposureLimit'
     */
    readonly totalExposureLimit: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CapPolicy, CapPolicy.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CapPolicy.Props = keyof CapPolicy.Props,
  > = $Osdk.Instance<CapPolicy, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CapPolicy.Props = keyof CapPolicy.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CapPolicy extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CapPolicy';
  primaryKeyApiName: 'capPolicyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CapPolicy.ObjectSet;
    props: CapPolicy.Props;
    linksType: CapPolicy.Links;
    strictProps: CapPolicy.StrictProps;
    requiredProps: 'capPolicyId';
    apiName: 'CapPolicy';
    description: 'Phase B exposure limits. perTrade, daily and total exposure limits are governed values; null or non-positive limits stay unknown and never permit execution.';
    displayName: 'Cap Policy';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      activationRequests: $ObjectMetadata.Link<ActivationRequest, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'capPolicyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CapPolicyId'
       */
      capPolicyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Currency'
       */
      currency: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DailyLimit'
       */
      dailyLimit: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveFrom'
       */
      effectiveFrom: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'PerTradeLimit'
       */
      perTradeLimit: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresOwner'
       */
      requiresOwner: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewedAt'
       */
      reviewedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalExposureLimit'
       */
      totalExposureLimit: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.CapPolicy';
    status: 'ACTIVE';
    titleProperty: 'capPolicyId';
    type: 'object';
    visibility: undefined;
  };
}

export const CapPolicy = {
  type: 'object',
  apiName: 'CapPolicy',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'capPolicyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CapPolicy',
  },
} satisfies CapPolicy & { internalDoNotUseMetadata: { rid: string } } as CapPolicy;
