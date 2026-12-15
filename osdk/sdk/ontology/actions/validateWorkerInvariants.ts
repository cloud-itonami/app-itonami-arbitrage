import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateWorkerInvariants {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    holdsMarketData: {
      displayName: 'HoldsMarketData';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    holdsPosition: {
      displayName: 'HoldsPosition';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    holdsStrategy: {
      displayName: 'HoldsStrategy';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    runtime: {
      displayName: 'Runtime';
      multiplicity: false;
      nullable: false;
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
    workerName: {
      displayName: 'WorkerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Assert that the worker facade holds no strategy, no market data, and no position.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holdsMarketData?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly holdsPosition?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly holdsStrategy: ActionParam.PrimitiveType<'boolean'>;

    readonly runtime: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assert that the worker facade holds no strategy, no market data, and no position.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateWorkerInvariants.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateWorkerInvariants.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assert that the worker facade holds no strategy, no market data, and no position.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [holdsMarketData]
 * @param {ActionParam.PrimitiveType<"boolean">} [holdsPosition]
 * @param {ActionParam.PrimitiveType<"boolean">} holdsStrategy
 * @param {ActionParam.PrimitiveType<"string">} runtime
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerName
 */
export interface validateWorkerInvariants extends ActionDefinition<validateWorkerInvariants.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateWorkerInvariants';
    description: 'Assert that the worker facade holds no strategy, no market data, and no position.';
    displayName: 'Validate Worker Invariants';
    modifiedEntities: {
      WorkerFacade: {
        created: true;
        modified: false;
      };
    };
    parameters: validateWorkerInvariants.ParamsDefinition;
    rid: 'ri.action.validate-worker-invariants';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-worker-invariants';

    signatures: validateWorkerInvariants.Signatures;
  };
  apiName: 'validateWorkerInvariants';
  type: 'action';
  unsanitizedApiName: 'validate-worker-invariants';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateWorkerInvariants: validateWorkerInvariants = {
  apiName: 'validateWorkerInvariants',
  type: 'action',
  unsanitizedApiName: 'validate-worker-invariants',
  osdkMetadata: $osdkMetadata,
};
