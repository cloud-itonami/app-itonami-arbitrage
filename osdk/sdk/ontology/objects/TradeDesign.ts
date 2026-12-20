import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ArbitrageSignal } from './ArbitrageSignal.js';
import type { Market } from './Market.js';
import type { VenueStatus } from './VenueStatus.js';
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

export namespace TradeDesign {
  export type PropertyKeys =
    | 'asset'
    | 'complianceFrameworks'
    | 'createdAt'
    | 'execution'
    | 'executionEnabled'
    | 'feeAssumptionBps'
    | 'killSwitch'
    | 'limitPrice'
    | 'marketId'
    | 'maxNotional'
    | 'quantity'
    | 'requiresOwner'
    | 'reviewedAt'
    | 'reviewNote'
    | 'side'
    | 'signalId'
    | 'slippageAssumptionBps'
    | 'state'
    | 'tradeDesignId'
    | 'venue'
    | 'venueId';

  export interface Links {
    readonly market: $SingleLinkAccessor<Market>;
    readonly signal: $SingleLinkAccessor<ArbitrageSignal>;
    readonly venue: $SingleLinkAccessor<VenueStatus>;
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
     *   display name: 'FeeAssumptionBps'
     */
    readonly feeAssumptionBps: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KillSwitch'
     */
    readonly killSwitch: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LimitPrice'
     */
    readonly limitPrice: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MarketId'
     */
    readonly marketId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxNotional'
     */
    readonly maxNotional: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Quantity'
     */
    readonly quantity: $PropType['double'] | undefined;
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
     *   display name: 'ReviewNote'
     */
    readonly reviewNote: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Side'
     */
    readonly side: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignalId'
     */
    readonly signalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SlippageAssumptionBps'
     */
    readonly slippageAssumptionBps: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'State'
     */
    readonly state: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TradeDesignId'
     */
    readonly tradeDesignId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Venue'
     */
    readonly venue: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VenueId'
     */
    readonly venueId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TradeDesign, TradeDesign.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TradeDesign.Props = keyof TradeDesign.Props,
  > = $Osdk.Instance<TradeDesign, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TradeDesign.Props = keyof TradeDesign.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TradeDesign extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TradeDesign';
  primaryKeyApiName: 'tradeDesignId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TradeDesign.ObjectSet;
    props: TradeDesign.Props;
    linksType: TradeDesign.Links;
    strictProps: TradeDesign.StrictProps;
    requiredProps: 'tradeDesignId';
    apiName: 'TradeDesign';
    description: 'Design-only draft linked to a signal and Torihiki market reference. It records limits, fee assumptions and review state, with no submit or execution path. Live activation requiresOwner and remains disabled.';
    displayName: 'Trade Design';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      market: $ObjectMetadata.Link<Market, false>;
      signal: $ObjectMetadata.Link<ArbitrageSignal, false>;
      venue: $ObjectMetadata.Link<VenueStatus, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tradeDesignId';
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
       *   display name: 'FeeAssumptionBps'
       */
      feeAssumptionBps: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KillSwitch'
       */
      killSwitch: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LimitPrice'
       */
      limitPrice: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MarketId'
       */
      marketId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxNotional'
       */
      maxNotional: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Quantity'
       */
      quantity: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'ReviewNote'
       */
      reviewNote: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Side'
       */
      side: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignalId'
       */
      signalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SlippageAssumptionBps'
       */
      slippageAssumptionBps: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'State'
       */
      state: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TradeDesignId'
       */
      tradeDesignId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Venue'
       */
      venue: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VenueId'
       */
      venueId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TradeDesign';
    status: 'ACTIVE';
    titleProperty: 'tradeDesignId';
    type: 'object';
    visibility: undefined;
  };
}

export const TradeDesign = {
  type: 'object',
  apiName: 'TradeDesign',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tradeDesignId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TradeDesign',
  },
} satisfies TradeDesign & { internalDoNotUseMetadata: { rid: string } } as TradeDesign;
