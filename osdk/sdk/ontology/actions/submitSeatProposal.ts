import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitSeatProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bundleId: {
      displayName: 'BundleId';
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
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedComponents: {
      displayName: 'ProposedComponents';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedSeatCount: {
      displayName: 'ProposedSeatCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    validationStatus: {
      displayName: 'ValidationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submits a seat proposal for validation against the parent bundle's invariants.
   */
  export interface Params {
    readonly bundleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly proposedComponents: ActionParam.PrimitiveType<'string'>;

    readonly proposedSeatCount: ActionParam.PrimitiveType<'integer'>;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validationStatus: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a seat proposal for validation against the parent bundle's invariants.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitSeatProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitSeatProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a seat proposal for validation against the parent bundle's invariants.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bundleId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"string">} proposedComponents
 * @param {ActionParam.PrimitiveType<"integer">} proposedSeatCount
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} validationStatus
 */
export interface submitSeatProposal extends ActionDefinition<submitSeatProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitSeatProposal';
    description: "Submits a seat proposal for validation against the parent bundle's invariants.";
    displayName: 'Submit Seat Proposal';
    modifiedEntities: {
      SeatProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitSeatProposal.ParamsDefinition;
    rid: 'ri.action.submit-seat-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-seat-proposal';

    signatures: submitSeatProposal.Signatures;
  };
  apiName: 'submitSeatProposal';
  type: 'action';
  unsanitizedApiName: 'submit-seat-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitSeatProposal: submitSeatProposal = {
  apiName: 'submitSeatProposal',
  type: 'action',
  unsanitizedApiName: 'submit-seat-proposal',
  osdkMetadata: $osdkMetadata,
};
