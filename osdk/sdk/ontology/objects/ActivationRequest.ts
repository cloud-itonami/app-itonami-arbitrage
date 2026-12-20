import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GateEvaluation } from './GateEvaluation.js';
import type { CapPolicy } from './CapPolicy.js';
import type { KillSwitch } from './KillSwitch.js';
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

export namespace ActivationRequest {
  export type PropertyKeys =
    | 'activationRequestId'
    | 'adrApprovalDigest'
    | 'adrApprovalRef'
    | 'asset'
    | 'capPolicyId'
    | 'createdAt'
    | 'execution'
    | 'executionEnabled'
    | 'killSwitchId'
    | 'legalReviewDigest'
    | 'legalReviewRef'
    | 'requestedBy'
    | 'requiresOwner'
    | 's3GateReceiptDigest'
    | 's3GateReceiptRef'
    | 'status'
    | 'venueId';

  export interface Links {
    readonly capPolicy: $SingleLinkAccessor<CapPolicy>;
    readonly gateEvaluations: GateEvaluation.ObjectSet;
    readonly killSwitch: $SingleLinkAccessor<KillSwitch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActivationRequestId'
     */
    readonly activationRequestId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AdrApprovalDigest'
     */
    readonly adrApprovalDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AdrApprovalRef'
     */
    readonly adrApprovalRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Asset'
     */
    readonly asset: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CapPolicyId'
     */
    readonly capPolicyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Execution'
     */
    readonly execution: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionEnabled'
     */
    readonly executionEnabled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KillSwitchId'
     */
    readonly killSwitchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LegalReviewDigest'
     */
    readonly legalReviewDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LegalReviewRef'
     */
    readonly legalReviewRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedBy'
     */
    readonly requestedBy: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresOwner'
     */
    readonly requiresOwner: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'S3GateReceiptDigest'
     */
    readonly s3GateReceiptDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'S3GateReceiptRef'
     */
    readonly s3GateReceiptRef: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ActivationRequest, ActivationRequest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ActivationRequest.Props = keyof ActivationRequest.Props,
  > = $Osdk.Instance<ActivationRequest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ActivationRequest.Props = keyof ActivationRequest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ActivationRequest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ActivationRequest';
  primaryKeyApiName: 'activationRequestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ActivationRequest.ObjectSet;
    props: ActivationRequest.Props;
    linksType: ActivationRequest.Links;
    strictProps: ActivationRequest.StrictProps;
    requiredProps: 'activationRequestId';
    apiName: 'ActivationRequest';
    description: 'Request to evaluate Phase B activation. It records evidence references only. requiresOwner is always true and executionEnabled is always false; a request never activates execution.';
    displayName: 'Activation Request';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      capPolicy: $ObjectMetadata.Link<CapPolicy, false>;
      gateEvaluations: $ObjectMetadata.Link<GateEvaluation, true>;
      killSwitch: $ObjectMetadata.Link<KillSwitch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'activationRequestId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActivationRequestId'
       */
      activationRequestId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AdrApprovalDigest'
       */
      adrApprovalDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AdrApprovalRef'
       */
      adrApprovalRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Asset'
       */
      asset: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CapPolicyId'
       */
      capPolicyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Execution'
       */
      execution: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionEnabled'
       */
      executionEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KillSwitchId'
       */
      killSwitchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LegalReviewDigest'
       */
      legalReviewDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LegalReviewRef'
       */
      legalReviewRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedBy'
       */
      requestedBy: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresOwner'
       */
      requiresOwner: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'S3GateReceiptDigest'
       */
      s3GateReceiptDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'S3GateReceiptRef'
       */
      s3GateReceiptRef: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ActivationRequest';
    status: 'ACTIVE';
    titleProperty: 'activationRequestId';
    type: 'object';
    visibility: undefined;
  };
}

export const ActivationRequest = {
  type: 'object',
  apiName: 'ActivationRequest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'activationRequestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ActivationRequest',
  },
} satisfies ActivationRequest & { internalDoNotUseMetadata: { rid: string } } as ActivationRequest;
