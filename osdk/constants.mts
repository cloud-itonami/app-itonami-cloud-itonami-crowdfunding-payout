export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-crowdfunding-payout" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-crowdfun-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.crowdfundingcreatorpayout" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiCrowdfundingPa" as const;
export const ONTOLOGY_DISPLAY_NAME = "Rewards Crowdfunding — Creator Payout, Holdbacks and Refunds" as const;
export const ONTOLOGY_SUMMARY = "An ontology for a zero-custody crowdfunding payout actor that computes creator allocations, derives release gates from fulfilment records, and maintains an append-only audit ledger across a 0→3 phase" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/crowdfunding-creator-payout-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PayoutCampaign": "entityId",
  "PayoutTranche": "entityId",
  "FulfilmentRecord": "entityId",
  "AuditLedgerEntry": "entityId",
  "PayoutPhase": "entityId",
  "RefundReserve": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "evaluate-release-gate": {
    "objectType": "PayoutTranche",
    "primaryKey": "entityId"
  },
  "authorize-tranche-release": {
    "objectType": "PayoutTranche",
    "primaryKey": "entityId"
  },
  "advance-phase-gate": {
    "objectType": "PayoutPhase",
    "primaryKey": "entityId"
  },
  "adjust-holdback-percent": {
    "objectType": "PayoutTranche",
    "primaryKey": "entityId"
  },
  "claim-refund-from-reserve": {
    "objectType": "RefundReserve",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
