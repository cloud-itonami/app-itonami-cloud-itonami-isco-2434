export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2434" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-243-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ictsalesisco2434" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2434" as const;
export const ONTOLOGY_DISPLAY_NAME = "ICT Sales Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 2434 (Information and Communications Technology Sales Professionals) covering licensing bundles, seat-count ceilings, component compatibility, and the langgraph decision" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ict-sales-isco-2434-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LicensingBundle": "bundleId",
  "SeatProposal": "proposalId",
  "GovernanceDecision": "decisionId",
  "AdvisorSession": "sessionId",
  "AuditLedgerEntry": "entryId",
  "PhysicsProbe": "probeId"
} as const;
export const ACTION_BINDINGS = {
  "register-licensing-bundle": {
    "objectType": "LicensingBundle",
    "primaryKey": "bundleId"
  },
  "submit-seat-proposal": {
    "objectType": "SeatProposal",
    "primaryKey": "proposalId"
  },
  "run-governance-pipeline": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "approve-human-interrupt": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "execute-physics-probe": {
    "objectType": "PhysicsProbe",
    "primaryKey": "probeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
