import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LicensingBundle } from './LicensingBundle.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
import type { AdvisorSession } from './AdvisorSession.js';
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

export namespace SeatProposal {
  export type PropertyKeys =
    | 'bundleId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'proposalId'
    | 'proposedComponents'
    | 'proposedSeatCount'
    | 'sessionId'
    | 'submittedAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'validationStatus';

  export interface Links {
    readonly bundle: $SingleLinkAccessor<LicensingBundle>;
    readonly decisions: GovernanceDecision.ObjectSet;
    readonly session: $SingleLinkAccessor<AdvisorSession>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BundleId'
     */
    readonly bundleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProposedComponents'
     */
    readonly proposedComponents: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposedSeatCount'
     */
    readonly proposedSeatCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationStatus'
     */
    readonly validationStatus: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SeatProposal, SeatProposal.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeatProposal.Props = keyof SeatProposal.Props,
  > = $Osdk.Instance<SeatProposal, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeatProposal.Props = keyof SeatProposal.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SeatProposal extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SeatProposal';
  primaryKeyApiName: 'proposalId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SeatProposal.ObjectSet;
    props: SeatProposal.Props;
    linksType: SeatProposal.Links;
    strictProps: SeatProposal.StrictProps;
    requiredProps: 'proposalId';
    apiName: 'SeatProposal';
    description: 'A proposed licensing configuration containing a seat count and component selections, validated against bundle invariants.';
    displayName: 'Seat Proposal';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      bundle: $ObjectMetadata.Link<LicensingBundle, false>;
      decisions: $ObjectMetadata.Link<GovernanceDecision, true>;
      session: $ObjectMetadata.Link<AdvisorSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'proposalId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BundleId'
       */
      bundleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedComponents'
       */
      proposedComponents: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedSeatCount'
       */
      proposedSeatCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationStatus'
       */
      validationStatus: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SeatProposal';
    status: 'ACTIVE';
    titleProperty: 'proposalId';
    type: 'object';
    visibility: undefined;
  };
}

export const SeatProposal = {
  type: 'object',
  apiName: 'SeatProposal',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'proposalId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SeatProposal',
  },
} satisfies SeatProposal & { internalDoNotUseMetadata: { rid: string } } as SeatProposal;
