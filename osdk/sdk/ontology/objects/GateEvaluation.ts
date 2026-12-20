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

export namespace GateEvaluation {
  export type PropertyKeys =
    | 'activationRequestId'
    | 'evidenceDigest'
    | 'evidenceRef'
    | 'executionEnabled'
    | 'expiresAt'
    | 'gate'
    | 'gateEvaluationId'
    | 'note'
    | 'observedAt'
    | 'requiresOwner'
    | 'schemaVersion'
    | 'status';

  export interface Links {
    readonly activationRequest: $SingleLinkAccessor<ActivationRequest>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActivationRequestId'
     */
    readonly activationRequestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceDigest'
     */
    readonly evidenceDigest: $PropType['string'] | undefined;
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
     *   display name: 'ExpiresAt'
     */
    readonly expiresAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Gate'
     */
    readonly gate: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateEvaluationId'
     */
    readonly gateEvaluationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Note'
     */
    readonly note: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservedAt'
     */
    readonly observedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresOwner'
     */
    readonly requiresOwner: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemaVersion'
     */
    readonly schemaVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GateEvaluation, GateEvaluation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GateEvaluation.Props = keyof GateEvaluation.Props,
  > = $Osdk.Instance<GateEvaluation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GateEvaluation.Props = keyof GateEvaluation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GateEvaluation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GateEvaluation';
  primaryKeyApiName: 'gateEvaluationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GateEvaluation.ObjectSet;
    props: GateEvaluation.Props;
    linksType: GateEvaluation.Links;
    strictProps: GateEvaluation.StrictProps;
    requiredProps: 'gateEvaluationId';
    apiName: 'GateEvaluation';
    description: 'Read-only evaluation result of one ADR 0033 / ADR 0057 gate. Missing or unknown evidence is not-ready, never ready. A ready result is an input for an owner decision, not execution permission.';
    displayName: 'Gate Evaluation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      activationRequest: $ObjectMetadata.Link<ActivationRequest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'gateEvaluationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActivationRequestId'
       */
      activationRequestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceDigest'
       */
      evidenceDigest: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExpiresAt'
       */
      expiresAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Gate'
       */
      gate: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateEvaluationId'
       */
      gateEvaluationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Note'
       */
      note: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservedAt'
       */
      observedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresOwner'
       */
      requiresOwner: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemaVersion'
       */
      schemaVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.GateEvaluation';
    status: 'ACTIVE';
    titleProperty: 'gateEvaluationId';
    type: 'object';
    visibility: undefined;
  };
}

export const GateEvaluation = {
  type: 'object',
  apiName: 'GateEvaluation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'gateEvaluationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GateEvaluation',
  },
} satisfies GateEvaluation & { internalDoNotUseMetadata: { rid: string } } as GateEvaluation;
