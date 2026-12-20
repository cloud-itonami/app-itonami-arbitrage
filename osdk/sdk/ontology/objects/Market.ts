import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace Market {
  export type PropertyKeys =
    | 'dataLoaded'
    | 'fundingRate'
    | 'lastPrice'
    | 'marketId'
    | 'markPrice'
    | 'maxLeverage'
    | 'openInterest'
    | 'oraclePrice'
    | 'oraclePublishers'
    | 'oracleStale'
    | 'readAt'
    | 'spread'
    | 'symbol'
    | 'venueId';

  export interface Links {
    readonly tradeDesigns: TradeDesign.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Data Loaded'
     */
    readonly dataLoaded: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Funding Rate'
     */
    readonly fundingRate: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Last Trade'
     */
    readonly lastPrice: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Market ID'
     */
    readonly marketId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Mark Price'
     */
    readonly markPrice: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Max Leverage'
     */
    readonly maxLeverage: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Open Interest'
     */
    readonly openInterest: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Oracle Price'
     */
    readonly oraclePrice: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Oracle Publishers'
     */
    readonly oraclePublishers: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Oracle Stale'
     */
    readonly oracleStale: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Last Read'
     */
    readonly readAt: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Spread'
     */
    readonly spread: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Symbol'
     */
    readonly symbol: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Venue ID'
     */
    readonly venueId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Market, Market.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Market.Props = keyof Market.Props,
  > = $Osdk.Instance<Market, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Market.Props = keyof Market.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Market extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Market';
  primaryKeyApiName: 'marketId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Market.ObjectSet;
    props: Market.Props;
    linksType: Market.Links;
    strictProps: Market.StrictProps;
    requiredProps: 'marketId';
    apiName: 'Market';
    description: undefined;
    displayName: 'Market';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      tradeDesigns: $ObjectMetadata.Link<TradeDesign, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'marketId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Data Loaded'
       */
      dataLoaded: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Funding Rate'
       */
      fundingRate: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Last Trade'
       */
      lastPrice: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Market ID'
       */
      marketId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Mark Price'
       */
      markPrice: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Max Leverage'
       */
      maxLeverage: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Open Interest'
       */
      openInterest: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Oracle Price'
       */
      oraclePrice: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Oracle Publishers'
       */
      oraclePublishers: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Oracle Stale'
       */
      oracleStale: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Last Read'
       */
      readAt: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Spread'
       */
      spread: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Symbol'
       */
      symbol: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Venue ID'
       */
      venueId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.Market';
    status: 'ACTIVE';
    titleProperty: 'symbol';
    type: 'object';
    visibility: undefined;
  };
}

export const Market = {
  type: 'object',
  apiName: 'Market',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'marketId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Market',
  },
} satisfies Market & { internalDoNotUseMetadata: { rid: string } } as Market;
