import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2434 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLicensingBundle = defineObject({
  apiName: "LicensingBundle",
  displayName: "Licensing Bundle",
  pluralDisplayName: "Licensing Bundles",
  description: "A registered software bundle with a hard seat-count ceiling and a set of compatible components, used as the lookup matrix for licensing quotes.",
  primaryKeyPropertyApiName: "bundleId",
  titlePropertyApiName: "bundleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bundleId: str(),
    bundleName: str(),
    maxSeats: int(),
    compatibleComponents: str(),
    probeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeatProposal = defineObject({
  apiName: "SeatProposal",
  displayName: "Seat Proposal",
  pluralDisplayName: "Seat Proposals",
  description: "A proposed licensing configuration containing a seat count and component selections, validated against bundle invariants.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    proposedSeatCount: int(),
    proposedComponents: str(),
    validationStatus: str(),
    submittedAt: ts(),
    bundleId: str(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "The outcome of the langgraph governor pipeline (intake → advise → govern → decide → commit/hold), including human-approval interrupt state.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    pipelineStage: str(),
    humanApprovalRequired: bool(),
    decisionOutcome: str(),
    decidedAt: ts(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorSession = defineObject({
  apiName: "AdvisorSession",
  displayName: "Advisor Session",
  pluralDisplayName: "Advisor Sessions",
  description: "A session record from the ICTSalesAdvisor actor, capturing the intake and advise phases of the langgraph pipeline.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    inquirySummary: str(),
    adviceGiven: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the audit ledger recording state transitions, approvals, and commits for traceability.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    actorIdentity: str(),
    occurredAt: ts(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicsProbe = defineObject({
  apiName: "PhysicsProbe",
  displayName: "Physics Probe",
  pluralDisplayName: "Physics Probes",
  description: "A measurement probe from the physical-AI bot (physai_measure.py / physai_evidence.py) that validates process-physics constraints against the ontology invariants.",
  primaryKeyPropertyApiName: "probeId",
  titlePropertyApiName: "probeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    probeId: str(),
    measurementValue: dbl(),
    constraintSatisfied: bool(),
    measuredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBundleContainsProposal = defineLink({
  apiName: "bundleContainsProposal",
  one: {
    object: objLicensingBundle,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeatProposal,
    metadata: {
      apiName: "bundle",
      displayName: "bundle",
      pluralDisplayName: "bundle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bundleId",
});

export const linkProposalTriggersDecision = defineLink({
  apiName: "proposalTriggersDecision",
  one: {
    object: objSeatProposal,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkSessionProducesProposal = defineLink({
  apiName: "sessionProducesProposal",
  one: {
    object: objAdvisorSession,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeatProposal,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkDecisionRecordedInLedger = defineLink({
  apiName: "decisionRecordedInLedger",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkProbeValidatesBundle = defineLink({
  apiName: "probeValidatesBundle",
  one: {
    object: objPhysicsProbe,
    metadata: {
      apiName: "probes",
      displayName: "probes",
      pluralDisplayName: "probes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLicensingBundle,
    metadata: {
      apiName: "bundle",
      displayName: "bundle",
      pluralDisplayName: "bundle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "probeId",
});

export const actionRegisterLicensingBundle = defineCreateObjectAction({
  objectType: objLicensingBundle,
  apiName: "register-licensing-bundle",
  displayName: "Register Licensing Bundle",
  description: "Registers a new licensing bundle with its seat-count ceiling and compatible-components set.",
  status: "active",
  parameterConfiguration: {
    bundleId: reqStr(),
    bundleName: reqStr(),
    maxSeats: reqInt(),
    compatibleComponents: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSeatProposal = defineCreateObjectAction({
  objectType: objSeatProposal,
  apiName: "submit-seat-proposal",
  displayName: "Submit Seat Proposal",
  description: "Submits a seat proposal for validation against the parent bundle's invariants.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposedSeatCount: reqInt(),
    proposedComponents: reqStr(),
    validationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunGovernancePipeline = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "run-governance-pipeline",
  displayName: "Run Governance Pipeline",
  description: "Initiates the langgraph StateGraph pipeline (intake → advise → govern → decide → commit/hold) for a given proposal.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    pipelineStage: reqStr(),
    humanApprovalRequired: reqBool(),
    decisionOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveHumanInterrupt = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "approve-human-interrupt",
  displayName: "Approve Human Interrupt",
  description: "Resolves a human-approval interrupt in the governance pipeline, allowing commit or hold.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    pipelineStage: reqStr(),
    humanApprovalRequired: reqBool(),
    decisionOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable entry to the audit ledger for a state transition or approval event.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    actorIdentity: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecutePhysicsProbe = defineCreateObjectAction({
  objectType: objPhysicsProbe,
  apiName: "execute-physics-probe",
  displayName: "Execute Physics Probe",
  description: "Runs a measurement probe via the physical-AI bot to validate process-physics constraints.",
  status: "active",
  parameterConfiguration: {
    probeId: reqStr(),
    measurementValue: reqDbl(),
    constraintSatisfied: reqBool(),
    measuredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
