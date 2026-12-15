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
    assetSymbol: {
      displayName: 'AssetSymbol';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPrivate: {
      displayName: 'IsPrivate';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    observedPrice: {
      displayName: 'ObservedPrice';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sourceEndpoint: {
      displayName: 'SourceEndpoint';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new price observation record from a public GET fetch, enforcing the private-observation invariant.
   */
  export interface Params {
    readonly assetSymbol: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPrivate?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly observedPrice: ActionParam.PrimitiveType<'double'>;

    readonly sourceEndpoint?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new price observation record from a public GET fetch, enforcing the private-observation invariant.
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
 * Create a new price observation record from a public GET fetch, enforcing the private-observation invariant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetSymbol
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPrivate]
 * @param {ActionParam.PrimitiveType<"timestamp">} observedAt
 * @param {ActionParam.PrimitiveType<"double">} observedPrice
 * @param {ActionParam.PrimitiveType<"string">} [sourceEndpoint]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordPriceObservation extends ActionDefinition<recordPriceObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPriceObservation';
    description: 'Create a new price observation record from a public GET fetch, enforcing the private-observation invariant.';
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
