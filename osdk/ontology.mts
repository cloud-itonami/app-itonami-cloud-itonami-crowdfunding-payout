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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-crowdfunding-payout under ADR-2608130100 and ADR-0093.",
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

export const objPayoutCampaign = defineObject({
  apiName: "PayoutCampaign",
  displayName: "Payout Campaign",
  pluralDisplayName: "Payout Campaigns",
  description: "A crowdfunding campaign whose creator payout schedule, tranche gates, and holdback rules are governed by this ontology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignName: str(),
    creatorId: str(),
    targetAmount: dbl(),
    currentPledged: dbl(),
    currencyCode: str(),
    launchedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPayoutTranche = defineObject({
  apiName: "PayoutTranche",
  displayName: "Payout Tranche",
  pluralDisplayName: "Payout Tranches",
  description: "A scheduled release of funds to the creator, gated by derived conditions from fulfilment and audit records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trancheIndex: int(),
    amount: dbl(),
    gateCondition: str(),
    releasedAt: ts(),
    isReleased: bool(),
    holdbackPercent: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFulfilmentRecord = defineObject({
  apiName: "FulfilmentRecord",
  displayName: "Fulfilment Record",
  pluralDisplayName: "Fulfilment Records",
  description: "A record of a creator's delivery obligation for a specific reward tier, used to derive release gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rewardTierId: str(),
    backerCount: int(),
    shippedAt: ts(),
    trackingProvided: bool(),
    deliveryConfirmed: bool(),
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
  description: "An append-only record of a payout decision, gate evaluation, or governance action within the actor's lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    recordedAt: ts(),
    payloadHash: str(),
    phaseAtRecord: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPayoutPhase = defineObject({
  apiName: "PayoutPhase",
  displayName: "Payout Phase",
  pluralDisplayName: "Payout Phases",
  description: "A phase in the 0→3 lifecycle gate that governs which payout operations are permissible.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseNumber: int(),
    enteredAt: ts(),
    isCurrent: bool(),
    gateFactsSnapshot: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRefundReserve = defineObject({
  apiName: "RefundReserve",
  displayName: "Refund Reserve",
  pluralDisplayName: "Refund Reserves",
  description: "A holdback account tracking funds reserved from creator payouts to cover potential refunds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reservedAmount: dbl(),
    releasedAmount: dbl(),
    refundClaimedAmount: dbl(),
    reserveExpiryAt: ts(),
    isLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCampaignHasTranches = defineLink({
  apiName: "campaignHasTranches",
  one: {
    object: objPayoutCampaign,
    metadata: {
      apiName: "tranches",
      displayName: "tranches",
      pluralDisplayName: "tranches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPayoutTranche,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrancheGatedByFulfilment = defineLink({
  apiName: "trancheGatedByFulfilment",
  one: {
    object: objPayoutTranche,
    metadata: {
      apiName: "fulfilmentRecords",
      displayName: "fulfilmentRecords",
      pluralDisplayName: "fulfilmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFulfilmentRecord,
    metadata: {
      apiName: "tranche",
      displayName: "tranche",
      pluralDisplayName: "tranche",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignHasAuditEntries = defineLink({
  apiName: "campaignHasAuditEntries",
  one: {
    object: objPayoutCampaign,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignHasPhases = defineLink({
  apiName: "campaignHasPhases",
  one: {
    object: objPayoutCampaign,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPayoutPhase,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignMaintainsReserve = defineLink({
  apiName: "campaignMaintainsReserve",
  one: {
    object: objPayoutCampaign,
    metadata: {
      apiName: "refundReserves",
      displayName: "refundReserves",
      pluralDisplayName: "refundReserves",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefundReserve,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEvaluateReleaseGate = defineCreateObjectAction({
  objectType: objPayoutTranche,
  apiName: "evaluate-release-gate",
  displayName: "Evaluate Release Gate",
  description: "Derives whether a tranche's gate condition is satisfied by evaluating current fulfilment records and phase state, producing an audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trancheIndex: reqInt(),
    amount: reqDbl(),
    gateCondition: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeTrancheRelease = defineCreateObjectAction({
  objectType: objPayoutTranche,
  apiName: "authorize-tranche-release",
  displayName: "Authorize Tranche Release",
  description: "Marks a tranche as authorised for release after its gate has been satisfied, recording the decision in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trancheIndex: reqInt(),
    amount: reqDbl(),
    gateCondition: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvancePhaseGate = defineCreateObjectAction({
  objectType: objPayoutPhase,
  apiName: "advance-phase-gate",
  displayName: "Advance Phase Gate",
  description: "Transitions the campaign's payout lifecycle from one phase to the next (0→1→2→3), snapshotting gate-facts at entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseNumber: reqInt(),
    enteredAt: reqTs(),
    isCurrent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdjustHoldbackPercent = defineCreateObjectAction({
  objectType: objPayoutTranche,
  apiName: "adjust-holdback-percent",
  displayName: "Adjust Holdback Percent",
  description: "Modifies the holdback percentage on a tranche to reflect updated refund risk assessment, appending the change to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trancheIndex: reqInt(),
    amount: reqDbl(),
    gateCondition: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClaimRefundFromReserve = defineCreateObjectAction({
  objectType: objRefundReserve,
  apiName: "claim-refund-from-reserve",
  displayName: "Claim Refund From Reserve",
  description: "Records a backer refund claim against the campaign's refund reserve, reducing the reserved amount and appending to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reservedAmount: reqDbl(),
    releasedAmount: reqDbl(),
    refundClaimedAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
