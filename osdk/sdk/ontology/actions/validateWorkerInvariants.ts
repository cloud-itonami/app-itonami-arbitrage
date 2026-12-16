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
    buildTarget: {
      displayName: 'BuildTarget';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    invariantsValid: {
      displayName: 'InvariantsValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastValidatedAt: {
      displayName: 'LastValidatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    platform: {
      displayName: 'Platform';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Runs invariant checks on the worker facade and updates the validation status.
   */
  export interface Params {
    readonly buildTarget: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invariantsValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastValidatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly platform: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs invariant checks on the worker facade and updates the validation status.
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
 * Runs invariant checks on the worker facade and updates the validation status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildTarget
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [invariantsValid]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastValidatedAt
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} platform
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateWorkerInvariants extends ActionDefinition<validateWorkerInvariants.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateWorkerInvariants';
    description: 'Runs invariant checks on the worker facade and updates the validation status.';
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
