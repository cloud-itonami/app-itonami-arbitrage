import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ArbitrageOpportunity } from './ArbitrageOpportunity.js';
import type { ArbitrageSignal } from './ArbitrageSignal.js';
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

export namespace PriceObservation {
  export type PropertyKeys =
    | 'ask'
    | 'asset'
    | 'bid'
    | 'comparable'
    | 'evidenceCid'
    | 'fetchedAt'
    | 'fresh'
    | 'last'
    | 'marketId'
    | 'mid'
    | 'observationId'
    | 'opportunityId'
    | 'schemaVersion'
    | 'signalId'
    | 'sourceUrl'
    | 'spot'
    | 'spreadBps'
    | 'unknownReason'
    | 'venue'
    | 'venueId';

  export interface Links {
    readonly opportunity: $SingleLinkAccessor<ArbitrageOpportunity>;
    readonly signal: $SingleLinkAccessor<ArbitrageSignal>;
    readonly venue: $SingleLinkAccessor<VenueStatus>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Ask'
     */
    readonly ask: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Asset'
     */
    readonly asset: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Bid'
     */
    readonly bid: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Comparable'
     */
    readonly comparable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceCid'
     */
    readonly evidenceCid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FetchedAt'
     */
    readonly fetchedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Fresh'
     */
    readonly fresh: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Last'
     */
    readonly last: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MarketId'
     */
    readonly marketId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Mid'
     */
    readonly mid: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservationId'
     */
    readonly observationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OpportunityId'
     */
    readonly opportunityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemaVersion'
     */
    readonly schemaVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignalId'
     */
    readonly signalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceUrl'
     */
    readonly sourceUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Spot'
     */
    readonly spot: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpreadBps'
     */
    readonly spreadBps: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnknownReason'
     */
    readonly unknownReason: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PriceObservation, PriceObservation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PriceObservation.Props = keyof PriceObservation.Props,
  > = $Osdk.Instance<PriceObservation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PriceObservation.Props = keyof PriceObservation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PriceObservation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PriceObservation';
  primaryKeyApiName: 'observationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PriceObservation.ObjectSet;
    props: PriceObservation.Props;
    linksType: PriceObservation.Links;
    strictProps: PriceObservation.StrictProps;
    requiredProps: 'observationId';
    apiName: 'PriceObservation';
    description: 'One observed venue/asset quote under awai-arb.price-observation.v1. Missing prices remain null and unknown values are never zero-filled.';
    displayName: 'Price Observation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      opportunity: $ObjectMetadata.Link<ArbitrageOpportunity, false>;
      signal: $ObjectMetadata.Link<ArbitrageSignal, false>;
      venue: $ObjectMetadata.Link<VenueStatus, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'observationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Ask'
       */
      ask: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Asset'
       */
      asset: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Bid'
       */
      bid: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Comparable'
       */
      comparable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceCid'
       */
      evidenceCid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FetchedAt'
       */
      fetchedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Fresh'
       */
      fresh: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Last'
       */
      last: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MarketId'
       */
      marketId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Mid'
       */
      mid: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationId'
       */
      observationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OpportunityId'
       */
      opportunityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemaVersion'
       */
      schemaVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignalId'
       */
      signalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceUrl'
       */
      sourceUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Spot'
       */
      spot: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpreadBps'
       */
      spreadBps: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnknownReason'
       */
      unknownReason: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PriceObservation';
    status: 'ACTIVE';
    titleProperty: 'observationId';
    type: 'object';
    visibility: undefined;
  };
}

export const PriceObservation = {
  type: 'object',
  apiName: 'PriceObservation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'observationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PriceObservation',
  },
} satisfies PriceObservation & { internalDoNotUseMetadata: { rid: string } } as PriceObservation;
