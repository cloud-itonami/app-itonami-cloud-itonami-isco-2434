import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerLicensingBundle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bundleId: {
      displayName: 'BundleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bundleName: {
      displayName: 'BundleName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    compatibleComponents: {
      displayName: 'CompatibleComponents';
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
    maxSeats: {
      displayName: 'MaxSeats';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    probeId: {
      displayName: 'ProbeId';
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
   * Registers a new licensing bundle with its seat-count ceiling and compatible-components set.
   */
  export interface Params {
    readonly bundleId: ActionParam.PrimitiveType<'string'>;

    readonly bundleName: ActionParam.PrimitiveType<'string'>;

    readonly compatibleComponents: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maxSeats: ActionParam.PrimitiveType<'integer'>;

    readonly probeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new licensing bundle with its seat-count ceiling and compatible-components set.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerLicensingBundle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerLicensingBundle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new licensing bundle with its seat-count ceiling and compatible-components set.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bundleId
 * @param {ActionParam.PrimitiveType<"string">} bundleName
 * @param {ActionParam.PrimitiveType<"string">} compatibleComponents
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} maxSeats
 * @param {ActionParam.PrimitiveType<"string">} [probeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerLicensingBundle extends ActionDefinition<registerLicensingBundle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerLicensingBundle';
    description: 'Registers a new licensing bundle with its seat-count ceiling and compatible-components set.';
    displayName: 'Register Licensing Bundle';
    modifiedEntities: {
      LicensingBundle: {
        created: true;
        modified: false;
      };
    };
    parameters: registerLicensingBundle.ParamsDefinition;
    rid: 'ri.action.register-licensing-bundle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-licensing-bundle';

    signatures: registerLicensingBundle.Signatures;
  };
  apiName: 'registerLicensingBundle';
  type: 'action';
  unsanitizedApiName: 'register-licensing-bundle';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerLicensingBundle: registerLicensingBundle = {
  apiName: 'registerLicensingBundle',
  type: 'action',
  unsanitizedApiName: 'register-licensing-bundle',
  osdkMetadata: $osdkMetadata,
};
