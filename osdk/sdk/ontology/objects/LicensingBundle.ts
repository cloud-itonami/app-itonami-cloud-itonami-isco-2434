import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SeatProposal } from './SeatProposal.js';
import type { PhysicsProbe } from './PhysicsProbe.js';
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

export namespace LicensingBundle {
  export type PropertyKeys =
    | 'bundleId'
    | 'bundleName'
    | 'compatibleComponents'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'maxSeats'
    | 'probeId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly bundle: $SingleLinkAccessor<PhysicsProbe>;
    readonly proposals: SeatProposal.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BundleId'
     */
    readonly bundleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BundleName'
     */
    readonly bundleName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompatibleComponents'
     */
    readonly compatibleComponents: $PropType['string'] | undefined;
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
     *   display name: 'MaxSeats'
     */
    readonly maxSeats: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProbeId'
     */
    readonly probeId: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LicensingBundle, LicensingBundle.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LicensingBundle.Props = keyof LicensingBundle.Props,
  > = $Osdk.Instance<LicensingBundle, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LicensingBundle.Props = keyof LicensingBundle.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LicensingBundle extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LicensingBundle';
  primaryKeyApiName: 'bundleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LicensingBundle.ObjectSet;
    props: LicensingBundle.Props;
    linksType: LicensingBundle.Links;
    strictProps: LicensingBundle.StrictProps;
    requiredProps: 'bundleId';
    apiName: 'LicensingBundle';
    description: 'A registered software bundle with a hard seat-count ceiling and a set of compatible components, used as the lookup matrix for licensing quotes.';
    displayName: 'Licensing Bundle';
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
      bundle: $ObjectMetadata.Link<PhysicsProbe, false>;
      proposals: $ObjectMetadata.Link<SeatProposal, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bundleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BundleId'
       */
      bundleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BundleName'
       */
      bundleName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompatibleComponents'
       */
      compatibleComponents: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'MaxSeats'
       */
      maxSeats: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProbeId'
       */
      probeId: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.LicensingBundle';
    status: 'ACTIVE';
    titleProperty: 'bundleId';
    type: 'object';
    visibility: undefined;
  };
}

export const LicensingBundle = {
  type: 'object',
  apiName: 'LicensingBundle',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bundleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LicensingBundle',
  },
} satisfies LicensingBundle & { internalDoNotUseMetadata: { rid: string } } as LicensingBundle;
