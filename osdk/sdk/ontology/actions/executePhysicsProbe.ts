import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executePhysicsProbe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    constraintSatisfied: {
      displayName: 'ConstraintSatisfied';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    measurementValue: {
      displayName: 'MeasurementValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    probeId: {
      displayName: 'ProbeId';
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
   * Runs a measurement probe via the physical-AI bot to validate process-physics constraints.
   */
  export interface Params {
    readonly constraintSatisfied: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly measurementValue: ActionParam.PrimitiveType<'double'>;

    readonly probeId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs a measurement probe via the physical-AI bot to validate process-physics constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executePhysicsProbe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executePhysicsProbe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs a measurement probe via the physical-AI bot to validate process-physics constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} constraintSatisfied
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} measuredAt
 * @param {ActionParam.PrimitiveType<"double">} measurementValue
 * @param {ActionParam.PrimitiveType<"string">} probeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executePhysicsProbe extends ActionDefinition<executePhysicsProbe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executePhysicsProbe';
    description: 'Runs a measurement probe via the physical-AI bot to validate process-physics constraints.';
    displayName: 'Execute Physics Probe';
    modifiedEntities: {
      PhysicsProbe: {
        created: true;
        modified: false;
      };
    };
    parameters: executePhysicsProbe.ParamsDefinition;
    rid: 'ri.action.execute-physics-probe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-physics-probe';

    signatures: executePhysicsProbe.Signatures;
  };
  apiName: 'executePhysicsProbe';
  type: 'action';
  unsanitizedApiName: 'execute-physics-probe';
  osdkMetadata: typeof $osdkMetadata;
}

export const executePhysicsProbe: executePhysicsProbe = {
  apiName: 'executePhysicsProbe',
  type: 'action',
  unsanitizedApiName: 'execute-physics-probe',
  osdkMetadata: $osdkMetadata,
};
