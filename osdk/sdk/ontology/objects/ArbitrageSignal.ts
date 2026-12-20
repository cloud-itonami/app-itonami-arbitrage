import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ArbitrageOpportunity } from './ArbitrageOpportunity.js';
import type { PriceObservation } from './PriceObservation.js';
import type { TradeDesign } from './TradeDesign.js';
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

export namespace ArbitrageSignal {
  export type PropertyKeys =
    | 'asset'
    | 'complianceFrameworks'
    | 'durationSeconds'
    | 'evidenceRefs'
    | 'execution'
    | 'executionEnabled'
    | 'feeAssumptionBps'
    | 'opportunityId'
    | 'paperPnl'
    | 'paperPnlLabel'
    | 'publishedAt'
    | 'signalId'
    | 'slippageAssumptionBps'
    | 'spreadBps'
    | 'status'
    | 'venuePair';

  export interface Links {
    readonly observations: PriceObservation.ObjectSet;
    readonly opportunity: $SingleLinkAccessor<ArbitrageOpportunity>;
    readonly tradeDesigns: TradeDesign.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Asset'
     */
    readonly asset: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComplianceFrameworks'
     */
    readonly complianceFrameworks: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DurationSeconds'
     */
    readonly durationSeconds: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceRefs'
     */
    readonly evidenceRefs: $PropType['string'] | undefined;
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
     *   display name: 'FeeAssumptionBps'
     */
    readonly feeAssumptionBps: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OpportunityId'
     */
    readonly opportunityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaperPnl'
     */
    readonly paperPnl: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaperPnlLabel'
     */
    readonly paperPnlLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublishedAt'
     */
    readonly publishedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignalId'
     */
    readonly signalId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SlippageAssumptionBps'
     */
    readonly slippageAssumptionBps: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpreadBps'
     */
    readonly spreadBps: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VenuePair'
     */
    readonly venuePair: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ArbitrageSignal, ArbitrageSignal.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ArbitrageSignal.Props = keyof ArbitrageSignal.Props,
  > = $Osdk.Instance<ArbitrageSignal, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ArbitrageSignal.Props = keyof ArbitrageSignal.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ArbitrageSignal extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ArbitrageSignal';
  primaryKeyApiName: 'signalId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ArbitrageSignal.ObjectSet;
    props: ArbitrageSignal.Props;
    linksType: ArbitrageSignal.Links;
    strictProps: ArbitrageSignal.StrictProps;
    requiredProps: 'signalId';
    apiName: 'ArbitrageSignal';
    description: 'A proposal derived from fresh comparable observations. Paper PnL is an estimation, not investment advice, and no guaranteed yield. Phase A permits publication and estimation only; execution is always none.';
    displayName: 'Arbitrage Signal';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      observations: $ObjectMetadata.Link<PriceObservation, true>;
      opportunity: $ObjectMetadata.Link<ArbitrageOpportunity, false>;
      tradeDesigns: $ObjectMetadata.Link<TradeDesign, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'signalId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Asset'
       */
      asset: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplianceFrameworks'
       */
      complianceFrameworks: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DurationSeconds'
       */
      durationSeconds: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceRefs'
       */
      evidenceRefs: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FeeAssumptionBps'
       */
      feeAssumptionBps: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OpportunityId'
       */
      opportunityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaperPnl'
       */
      paperPnl: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaperPnlLabel'
       */
      paperPnlLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublishedAt'
       */
      publishedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignalId'
       */
      signalId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SlippageAssumptionBps'
       */
      slippageAssumptionBps: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpreadBps'
       */
      spreadBps: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VenuePair'
       */
      venuePair: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ArbitrageSignal';
    status: 'ACTIVE';
    titleProperty: 'signalId';
    type: 'object';
    visibility: undefined;
  };
}

export const ArbitrageSignal = {
  type: 'object',
  apiName: 'ArbitrageSignal',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'signalId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ArbitrageSignal',
  },
} satisfies ArbitrageSignal & { internalDoNotUseMetadata: { rid: string } } as ArbitrageSignal;
