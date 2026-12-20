import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordPriceObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ask: {
      displayName: 'Ask';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    asset: {
      displayName: 'Asset';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    bid: {
      displayName: 'Bid';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    comparable: {
      displayName: 'Comparable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evidenceCid: {
      displayName: 'EvidenceCid';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    fetchedAt: {
      displayName: 'FetchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    fresh: {
      displayName: 'Fresh';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    last: {
      displayName: 'Last';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    marketId: {
      displayName: 'MarketId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    mid: {
      displayName: 'Mid';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    observationId: {
      displayName: 'ObservationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    opportunityId: {
      displayName: 'OpportunityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signalId: {
      displayName: 'SignalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    spot: {
      displayName: 'Spot';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    spreadBps: {
      displayName: 'SpreadBps';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    unknownReason: {
      displayName: 'UnknownReason';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    venue: {
      displayName: 'Venue';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    venueId: {
      displayName: 'VenueId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Design-layer VALIDATE_ONLY record of a price observation. Missing values stay null; unknown is never zero-filled.
   */
  export interface Params {
    readonly ask?: ActionParam.PrimitiveType<'double'> | null;

    readonly asset?: ActionParam.PrimitiveType<'string'> | null;

    readonly bid?: ActionParam.PrimitiveType<'double'> | null;

    readonly comparable: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceCid?: ActionParam.PrimitiveType<'string'> | null;

    readonly fetchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly fresh: ActionParam.PrimitiveType<'boolean'>;

    readonly last?: ActionParam.PrimitiveType<'double'> | null;

    readonly marketId?: ActionParam.PrimitiveType<'string'> | null;

    readonly mid?: ActionParam.PrimitiveType<'double'> | null;

    readonly observationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly opportunityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly signalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly spot?: ActionParam.PrimitiveType<'double'> | null;

    readonly spreadBps?: ActionParam.PrimitiveType<'double'> | null;

    readonly unknownReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly venue?: ActionParam.PrimitiveType<'string'> | null;

    readonly venueId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Design-layer VALIDATE_ONLY record of a price observation. Missing values stay null; unknown is never zero-filled.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordPriceObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordPriceObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Design-layer VALIDATE_ONLY record of a price observation. Missing values stay null; unknown is never zero-filled.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [ask]
 * @param {ActionParam.PrimitiveType<"string">} [asset]
 * @param {ActionParam.PrimitiveType<"double">} [bid]
 * @param {ActionParam.PrimitiveType<"boolean">} comparable
 * @param {ActionParam.PrimitiveType<"string">} [evidenceCid]
 * @param {ActionParam.PrimitiveType<"timestamp">} [fetchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} fresh
 * @param {ActionParam.PrimitiveType<"double">} [last]
 * @param {ActionParam.PrimitiveType<"string">} [marketId]
 * @param {ActionParam.PrimitiveType<"double">} [mid]
 * @param {ActionParam.PrimitiveType<"string">} [observationId]
 * @param {ActionParam.PrimitiveType<"string">} [opportunityId]
 * @param {ActionParam.PrimitiveType<"string">} [signalId]
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"double">} [spot]
 * @param {ActionParam.PrimitiveType<"double">} [spreadBps]
 * @param {ActionParam.PrimitiveType<"string">} [unknownReason]
 * @param {ActionParam.PrimitiveType<"string">} [venue]
 * @param {ActionParam.PrimitiveType<"string">} [venueId]
 */
export interface recordPriceObservation extends ActionDefinition<recordPriceObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPriceObservation';
    description: 'Design-layer VALIDATE_ONLY record of a price observation. Missing values stay null; unknown is never zero-filled.';
    displayName: 'Record Price Observation';
    modifiedEntities: {
      PriceObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: recordPriceObservation.ParamsDefinition;
    rid: 'ri.action.record-price-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-price-observation';

    signatures: recordPriceObservation.Signatures;
  };
  apiName: 'recordPriceObservation';
  type: 'action';
  unsanitizedApiName: 'record-price-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordPriceObservation: recordPriceObservation = {
  apiName: 'recordPriceObservation',
  type: 'action',
  unsanitizedApiName: 'record-price-observation',
  osdkMetadata: $osdkMetadata,
};
