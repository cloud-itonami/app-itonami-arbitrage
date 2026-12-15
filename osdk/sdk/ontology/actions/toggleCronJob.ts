import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace toggleCronJob {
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
    isEnabled: {
      displayName: 'IsEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jobName: {
      displayName: 'JobName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduleExpression: {
      displayName: 'ScheduleExpression';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetScript: {
      displayName: 'TargetScript';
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
  };

  /**
   * Enable or disable a scheduled cron job within the bot profile.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jobName: ActionParam.PrimitiveType<'string'>;

    readonly scheduleExpression: ActionParam.PrimitiveType<'string'>;

    readonly targetScript: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enable or disable a scheduled cron job within the bot profile.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: toggleCronJob.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<toggleCronJob.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enable or disable a scheduled cron job within the bot profile.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnabled]
 * @param {ActionParam.PrimitiveType<"string">} jobName
 * @param {ActionParam.PrimitiveType<"string">} scheduleExpression
 * @param {ActionParam.PrimitiveType<"string">} targetScript
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface toggleCronJob extends ActionDefinition<toggleCronJob.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'toggleCronJob';
    description: 'Enable or disable a scheduled cron job within the bot profile.';
    displayName: 'Toggle Cron Job';
    modifiedEntities: {
      CronJob: {
        created: true;
        modified: false;
      };
    };
    parameters: toggleCronJob.ParamsDefinition;
    rid: 'ri.action.toggle-cron-job';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'toggle-cron-job';

    signatures: toggleCronJob.Signatures;
  };
  apiName: 'toggleCronJob';
  type: 'action';
  unsanitizedApiName: 'toggle-cron-job';
  osdkMetadata: typeof $osdkMetadata;
}

export const toggleCronJob: toggleCronJob = {
  apiName: 'toggleCronJob',
  type: 'action',
  unsanitizedApiName: 'toggle-cron-job',
  osdkMetadata: $osdkMetadata,
};
