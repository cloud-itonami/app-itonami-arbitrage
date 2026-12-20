import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineModifyObjectAction,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

const closedOneOf = (...values: string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
  otherValueAllowed: false,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

// Torihiki owns Market and VenueStatus. Import their API shape as foreign
// references; rows remain in the Torihiki store, never in this ontology.
export const extMarket = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "Market",
  displayName: "Market",
  pluralDisplayName: "Markets",
  primaryKeyPropertyApiName: "marketId",
  titlePropertyApiName: "symbol",
  properties: [
    { apiName: "marketId", type: "string", displayName: "Market ID" },
    { apiName: "venueId", type: "string", displayName: "Venue ID" },
    { apiName: "symbol", type: "string", displayName: "Symbol" },
    { apiName: "markPrice", type: "integer", displayName: "Mark Price" },
    { apiName: "oraclePrice", type: "integer", displayName: "Oracle Price" },
    { apiName: "lastPrice", type: "integer", displayName: "Last Trade" },
    { apiName: "openInterest", type: "integer", displayName: "Open Interest" },
    { apiName: "fundingRate", type: "integer", displayName: "Funding Rate" },
    { apiName: "maxLeverage", type: "integer", displayName: "Max Leverage" },
    { apiName: "oracleStale", type: "boolean", displayName: "Oracle Stale" },
    { apiName: "oraclePublishers", type: "integer", displayName: "Oracle Publishers" },
    { apiName: "spread", type: "integer", displayName: "Spread" },
    { apiName: "dataLoaded", type: "boolean", displayName: "Data Loaded" },
    { apiName: "readAt", type: "string", displayName: "Last Read" },
  ],
} as const;
importOntologyEntity(extMarket as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extVenueStatus = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "VenueStatus",
  displayName: "Venue Status",
  pluralDisplayName: "Venue Statuses",
  primaryKeyPropertyApiName: "venueId",
  titlePropertyApiName: "chainId",
  properties: [
    { apiName: "venueId", type: "string", displayName: "Venue ID" },
    { apiName: "chainId", type: "string", displayName: "Chain ID" },
    { apiName: "height", type: "integer", displayName: "Height" },
    { apiName: "consensus", type: "string", displayName: "Consensus" },
    { apiName: "collateral", type: "string", displayName: "Collateral" },
    { apiName: "stateRoot", type: "string", displayName: "State Root" },
    { apiName: "singleSequencer", type: "boolean", displayName: "Single Sequencer" },
    { apiName: "unbackedCollateral", type: "boolean", displayName: "Unbacked Collateral" },
    { apiName: "warningsJson", type: "string", displayName: "Warnings" },
    { apiName: "dataLoaded", type: "boolean", displayName: "Data Loaded" },
    { apiName: "endpoint", type: "string", displayName: "Endpoint" },
    { apiName: "readAt", type: "string", displayName: "Last Read" },
  ],
} as const;
importOntologyEntity(extVenueStatus as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBotProfile = defineObject({
  apiName: "BotProfile",
  displayName: "Bot Profile",
  pluralDisplayName: "Bot Profiles",
  description: "The awai-arb agent profile that defines the resident bot's identity, skills, and scheduled jobs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    rail: str(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCronJob = defineObject({
  apiName: "CronJob",
  displayName: "Cron Job",
  pluralDisplayName: "Cron Jobs",
  description: "A scheduled task within the bot profile that triggers measurement runs or summary generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobName: str(),
    scheduleExpression: str(),
    enabled: bool(),
    lastRunAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeasurementRun = defineObject({
  apiName: "MeasurementRun",
  displayName: "Measurement Run",
  pluralDisplayName: "Measurement Runs",
  description: "A single execution of the arb_measure script that captures price data across exchanges.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startedAt: ts(),
    completedAt: ts(),
    status: str(),
    observationCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

// Reflected from Yataverse PR #456. This replaces the earlier observation
// projection while preserving the awai-arb.price-observation.v1 semantics:
// missing prices stay null and unknown values are never zero-filled.
export const objPriceObservation = defineObject({
  apiName: "PriceObservation",
  displayName: "Price Observation",
  pluralDisplayName: "Price Observations",
  description: "One observed venue/asset quote under awai-arb.price-observation.v1. Missing prices remain null and unknown values are never zero-filled.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  properties: {
    observationId: str(),
    opportunityId: str(),
    signalId: str(),
    venue: str(),
    venueId: str(),
    asset: str(),
    marketId: str(),
    bid: dbl(),
    ask: dbl(),
    mid: dbl(),
    last: dbl(),
    spot: dbl(),
    fetchedAt: ts(),
    fresh: bool(),
    comparable: bool(),
    spreadBps: dbl(),
    schemaVersion: str(),
    sourceUrl: str(),
    evidenceCid: str(),
    unknownReason: str(),
  },
});

export const objArbitrageOpportunity = defineObject({
  apiName: "ArbitrageOpportunity",
  displayName: "Arbitrage Opportunity",
  pluralDisplayName: "Arbitrage Opportunities",
  description: "Observed or proposed price or non-financial asymmetry. Phase A records a design proposal only; it never grants execution.",
  primaryKeyPropertyApiName: "opportunityId",
  titlePropertyApiName: "title",
  properties: {
    opportunityId: str(),
    title: str(),
    kind: str(),
    severity: str(),
    scope: str(),
    topicCategory: str(),
    status: str(),
    evidenceRefs: str(),
    estimatedAffectedPopulation: int(),
    generatedAt: ts(),
    createdAt: ts(),
    executionEnabled: bool(),
    complianceFrameworks: str(),
    requiresOwner: bool(),
  },
});

export const objArbitrageSignal = defineObject({
  apiName: "ArbitrageSignal",
  displayName: "Arbitrage Signal",
  pluralDisplayName: "Arbitrage Signals",
  description: "A proposal derived from fresh comparable observations. Paper PnL is an estimation, not investment advice, and no guaranteed yield. Phase A permits publication and estimation only; execution is always none.",
  primaryKeyPropertyApiName: "signalId",
  titlePropertyApiName: "signalId",
  properties: {
    signalId: str(),
    opportunityId: str(),
    venuePair: str(),
    asset: str(),
    spreadBps: dbl(),
    durationSeconds: int(),
    paperPnl: dbl(),
    paperPnlLabel: str(),
    feeAssumptionBps: dbl(),
    slippageAssumptionBps: dbl(),
    execution: str(),
    status: str(),
    publishedAt: ts(),
    evidenceRefs: str(),
    executionEnabled: bool(),
    complianceFrameworks: str(),
  },
});

export const objTradeDesign = defineObject({
  apiName: "TradeDesign",
  displayName: "Trade Design",
  pluralDisplayName: "Trade Designs",
  description: "Design-only draft linked to a signal and Torihiki market reference. It records limits, fee assumptions and review state, with no submit or execution path. Live activation requiresOwner and remains disabled.",
  primaryKeyPropertyApiName: "tradeDesignId",
  titlePropertyApiName: "tradeDesignId",
  properties: {
    tradeDesignId: str(),
    signalId: str(),
    marketId: str(),
    venue: str(),
    venueId: str(),
    asset: str(),
    side: str(),
    quantity: dbl(),
    limitPrice: dbl(),
    maxNotional: dbl(),
    feeAssumptionBps: dbl(),
    slippageAssumptionBps: dbl(),
    killSwitch: bool(),
    requiresOwner: bool(),
    execution: str(),
    state: str(),
    reviewNote: str(),
    reviewedAt: ts(),
    createdAt: ts(),
    executionEnabled: bool(),
    complianceFrameworks: str(),
  },
});

export const objDonationIntake = defineObject({
  apiName: "DonationIntake",
  displayName: "Donation Intake",
  pluralDisplayName: "Donation Intakes",
  description: "ADR 0033 donation receipt reference. It records an intake and public receipt CID; it does not bind a wallet, sign, or move money.",
  primaryKeyPropertyApiName: "intakeId",
  titlePropertyApiName: "intakeId",
  properties: {
    intakeId: str(),
    amount: dbl(),
    asset: str(),
    receiptCid: str(),
    receivedAt: ts(),
    payerRef: str(),
    status: str(),
    liveRail: bool(),
    requiresOwner: bool(),
    executionEnabled: bool(),
  },
});

export const objRevenueAllocation = defineObject({
  apiName: "RevenueAllocation",
  displayName: "Revenue Allocation",
  pluralDisplayName: "Revenue Allocations",
  description: "ADR 0033 allocation of a donation receipt to running cost or relief pool. Intake total must equal allocation total for a net-zero check.",
  primaryKeyPropertyApiName: "allocationId",
  titlePropertyApiName: "allocationId",
  properties: {
    allocationId: str(),
    intakeId: str(),
    purpose: str(),
    amount: dbl(),
    asset: str(),
    receiptCid: str(),
    allocatedAt: ts(),
    status: str(),
    liveRail: bool(),
    requiresOwner: bool(),
    executionEnabled: bool(),
  },
});

// ADR 0057 (AWAI-4556) Phase B activation gate definitions, mirrored from
// network-awai/app-itonami-yataverse ontology/arbitrage-trade/ontology.mts.
// These record gate evidence and policy only. No object here enables execution:
// executionEnabled stays false and requiresOwner stays true on every activation.
export const objGateEvaluation = defineObject({
  apiName: "GateEvaluation",
  displayName: "Gate Evaluation",
  pluralDisplayName: "Gate Evaluations",
  description: "Read-only evaluation result of one ADR 0033 / ADR 0057 gate. Missing or unknown evidence is not-ready, never ready. A ready result is an input for an owner decision, not execution permission.",
  primaryKeyPropertyApiName: "gateEvaluationId",
  titlePropertyApiName: "gateEvaluationId",
  properties: {
    gateEvaluationId: str(),
    activationRequestId: str(),
    gate: str(),
    status: str(),
    evidenceRef: str(),
    evidenceDigest: str(),
    observedAt: ts(),
    expiresAt: ts(),
    note: str(),
    schemaVersion: str(),
    executionEnabled: bool(),
    requiresOwner: bool(),
  },
});

export const objCapPolicy = defineObject({
  apiName: "CapPolicy",
  displayName: "Cap Policy",
  pluralDisplayName: "Cap Policies",
  description: "Phase B exposure limits. perTrade, daily and total exposure limits are governed values; null or non-positive limits stay unknown and never permit execution.",
  primaryKeyPropertyApiName: "capPolicyId",
  titlePropertyApiName: "capPolicyId",
  properties: {
    capPolicyId: str(),
    currency: str(),
    perTradeLimit: dbl(),
    dailyLimit: dbl(),
    totalExposureLimit: dbl(),
    status: str(),
    effectiveFrom: ts(),
    reviewedAt: ts(),
    evidenceRef: str(),
    requiresOwner: bool(),
    executionEnabled: bool(),
  },
});

export const objAllowlistEntry = defineObject({
  apiName: "AllowlistEntry",
  displayName: "Allowlist Entry",
  pluralDisplayName: "Allowlist Entries",
  description: "Phase B venue or asset allowlist entry. Only entries with kind venue or asset and status active are usable; unknown venues or assets are denied.",
  primaryKeyPropertyApiName: "allowlistEntryId",
  titlePropertyApiName: "allowlistEntryId",
  properties: {
    allowlistEntryId: str(),
    kind: str(),
    venueId: str(),
    asset: str(),
    status: str(),
    evidenceRef: str(),
    addedAt: ts(),
    requiresOwner: bool(),
    executionEnabled: bool(),
  },
});

export const objKillSwitch = defineObject({
  apiName: "KillSwitch",
  displayName: "Kill Switch",
  pluralDisplayName: "Kill Switches",
  description: "Phase B kill switch state. Default is engaged (execution off). Only the owner can release it; engagement halts new orders.",
  primaryKeyPropertyApiName: "killSwitchId",
  titlePropertyApiName: "killSwitchId",
  properties: {
    killSwitchId: str(),
    state: str(),
    scope: str(),
    reason: str(),
    changedAt: ts(),
    changedBy: str(),
    requiresOwner: bool(),
    executionEnabled: bool(),
  },
});

export const objActivationRequest = defineObject({
  apiName: "ActivationRequest",
  displayName: "Activation Request",
  pluralDisplayName: "Activation Requests",
  description: "Request to evaluate Phase B activation. It records evidence references only. requiresOwner is always true and executionEnabled is always false; a request never activates execution.",
  primaryKeyPropertyApiName: "activationRequestId",
  titlePropertyApiName: "activationRequestId",
  properties: {
    activationRequestId: str(),
    requestedBy: str(),
    adrApprovalRef: str(),
    adrApprovalDigest: str(),
    s3GateReceiptRef: str(),
    s3GateReceiptDigest: str(),
    legalReviewRef: str(),
    legalReviewDigest: str(),
    venueId: str(),
    asset: str(),
    capPolicyId: str(),
    killSwitchId: str(),
    status: str(),
    createdAt: ts(),
    requiresOwner: bool(),
    execution: str(),
    executionEnabled: bool(),
  },
});

export const objEvidenceArtifact = defineObject({
  apiName: "EvidenceArtifact",
  displayName: "Evidence Artifact",
  pluralDisplayName: "Evidence Artifacts",
  description: "A file artifact (screenshot, log, or data dump) that serves as proof of a measurement or system state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    artifactType: str(),
    capturedAt: ts(),
    archived: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerFacade = defineObject({
  apiName: "WorkerFacade",
  displayName: "Worker Facade",
  pluralDisplayName: "Worker Facades",
  description: "The Tauri-based worker process that orchestrates measurement runs and enforces invariants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platform: str(),
    buildTarget: str(),
    lastValidatedAt: ts(),
    invariantsValid: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProfileContainsCronJob = defineLink({
  apiName: "profileContainsCronJob",
  one: {
    object: objBotProfile,
    metadata: {
      apiName: "cronJobs",
      displayName: "cronJobs",
      pluralDisplayName: "cronJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCronJob,
    metadata: {
      apiName: "owningProfile",
      displayName: "owningProfile",
      pluralDisplayName: "owningProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCronJobTriggersMeasurement = defineLink({
  apiName: "cronJobTriggersMeasurement",
  one: {
    object: objCronJob,
    metadata: {
      apiName: "triggeredRuns",
      displayName: "triggeredRuns",
      pluralDisplayName: "triggeredRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeasurementRun,
    metadata: {
      apiName: "triggeringJob",
      displayName: "triggeringJob",
      pluralDisplayName: "triggeringJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

// Yataverse PR #456 link declarations. The eight source-side links expose
// their 16 directional sides in the compiled ontology.
export const linkOpportunityObservations = defineLink({
  apiName: "opportunity-observations",
  one: { object: objArbitrageOpportunity, metadata: { apiName: "observations" } },
  toMany: { object: objPriceObservation, metadata: { apiName: "opportunity" } },
  manyForeignKeyProperty: "opportunityId",
});

export const linkSignalOpportunity = defineLink({
  apiName: "signal-opportunity",
  one: { object: objArbitrageOpportunity, metadata: { apiName: "signals" } },
  toMany: { object: objArbitrageSignal, metadata: { apiName: "opportunity" } },
  manyForeignKeyProperty: "opportunityId",
});

export const linkSignalObservations = defineLink({
  apiName: "signal-observations",
  one: { object: objArbitrageSignal, metadata: { apiName: "observations" } },
  toMany: { object: objPriceObservation, metadata: { apiName: "signal" } },
  manyForeignKeyProperty: "signalId",
});

export const linkObservationVenue = defineLink({
  apiName: "observation-venue",
  one: { object: extVenueStatus as unknown as ObjectType, metadata: { apiName: "observations" } },
  toMany: { object: objPriceObservation, metadata: { apiName: "venue" } },
  manyForeignKeyProperty: "venueId",
});

export const linkTradeDesignSignal = defineLink({
  apiName: "trade-design-signal",
  one: { object: objArbitrageSignal, metadata: { apiName: "tradeDesigns" } },
  toMany: { object: objTradeDesign, metadata: { apiName: "signal" } },
  manyForeignKeyProperty: "signalId",
});

export const linkTradeDesignMarket = defineLink({
  apiName: "trade-design-market",
  one: { object: extMarket as unknown as ObjectType, metadata: { apiName: "tradeDesigns" } },
  toMany: { object: objTradeDesign, metadata: { apiName: "market" } },
  manyForeignKeyProperty: "marketId",
});

export const linkTradeDesignVenue = defineLink({
  apiName: "trade-design-venue",
  one: { object: extVenueStatus as unknown as ObjectType, metadata: { apiName: "tradeDesigns" } },
  toMany: { object: objTradeDesign, metadata: { apiName: "venue" } },
  manyForeignKeyProperty: "venueId",
});

export const linkAllocationIntake = defineLink({
  apiName: "allocation-intake",
  one: { object: objDonationIntake, metadata: { apiName: "allocations" } },
  toMany: { object: objRevenueAllocation, metadata: { apiName: "intake" } },
  manyForeignKeyProperty: "intakeId",
});

export const linkActivationGateEvaluations = defineLink({
  apiName: "activation-gate-evaluations",
  one: {
    object: objActivationRequest,
    metadata: { apiName: "gateEvaluations" },
  },
  toMany: {
    object: objGateEvaluation,
    metadata: { apiName: "activationRequest" },
  },
  manyForeignKeyProperty: "activationRequestId",
});

export const linkActivationCapPolicy = defineLink({
  apiName: "activation-cap-policy",
  one: {
    object: objCapPolicy,
    metadata: { apiName: "activationRequests" },
  },
  toMany: {
    object: objActivationRequest,
    metadata: { apiName: "capPolicy" },
  },
  manyForeignKeyProperty: "capPolicyId",
});

export const linkActivationKillSwitch = defineLink({
  apiName: "activation-kill-switch",
  one: {
    object: objKillSwitch,
    metadata: { apiName: "activationRequests" },
  },
  toMany: {
    object: objActivationRequest,
    metadata: { apiName: "killSwitch" },
  },
  manyForeignKeyProperty: "killSwitchId",
});

export const linkMeasurementRunGeneratesEvidence = defineLink({
  apiName: "measurementRunGeneratesEvidence",
  one: {
    object: objMeasurementRun,
    metadata: {
      apiName: "evidenceArtifacts",
      displayName: "evidenceArtifacts",
      pluralDisplayName: "evidenceArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "generatingRun",
      displayName: "generatingRun",
      pluralDisplayName: "generatingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkerFacadeExecutesMeasurement = defineLink({
  apiName: "workerFacadeExecutesMeasurement",
  one: {
    object: objWorkerFacade,
    metadata: {
      apiName: "executedRuns",
      displayName: "executedRuns",
      pluralDisplayName: "executedRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeasurementRun,
    metadata: {
      apiName: "executingFacade",
      displayName: "executingFacade",
      pluralDisplayName: "executingFacade",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "awaiArbitrageObservationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "awaiArbitrageObservationGovernedRecords",
      displayName: "awaiArbitrageObservationGovernedRecords",
      pluralDisplayName: "awaiArbitrageObservationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBotProfile,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "awaiArbitrageObservationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "awaiArbitrageObservationDomainItems",
      displayName: "awaiArbitrageObservationDomainItems",
      pluralDisplayName: "awaiArbitrageObservationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBotProfile,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateMeasurementRun = defineCreateObjectAction({
  objectType: objMeasurementRun,
  apiName: "initiate-measurement-run",
  displayName: "Initiate Measurement Run",
  description: "Creates a new measurement run record and begins capturing price observations across configured exchanges.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

// Yataverse PR #456 action definitions. Guard fields are non-parameters and
// carry static values, so callers cannot override execution, owner, or rail
// gates. Every action is design/observation-only and validates without
// executing a trade.
export const actionRegisterArbitrageOpportunity = defineCreateObjectAction({
  objectType: objArbitrageOpportunity,
  apiName: "register-arbitrage-opportunity",
  displayName: "Register Arbitrage Opportunity",
  description: "Design-layer VALIDATE_ONLY record of an observed or proposed opportunity. No trade execution is authorized.",
  primaryKeyOption: "userInput",
  nonParameterMappings: {
    executionEnabled: { type: "staticValue", staticValue: { type: "boolean", boolean: false } },
    requiresOwner: { type: "staticValue", staticValue: { type: "boolean", boolean: true } },
    complianceFrameworks: { type: "staticValue", staticValue: { type: "string", string: "NoExecution,EducationalOnly" } },
  },
  parameterConfiguration: {
    kind: { required: true, allowedValues: closedOneOf("information", "goods", "procedural", "social") },
    severity: { required: true, allowedValues: closedOneOf("low", "mid", "high", "critical") },
    status: { required: true, allowedValues: closedOneOf("observed", "proposed") },
  },
});

export const actionRecordPriceObservation = defineCreateObjectAction({
  objectType: objPriceObservation,
  apiName: "record-price-observation",
  displayName: "Record Price Observation",
  description: "Design-layer VALIDATE_ONLY record of a price observation. Missing values stay null; unknown is never zero-filled.",
  primaryKeyOption: "userInput",
  nonParameterMappings: {
    schemaVersion: { type: "staticValue", staticValue: { type: "string", string: "awai-arb.price-observation.v1" } },
  },
  parameterConfiguration: {
    fresh: { required: true },
    comparable: { required: true },
  },
});

export const actionPublishArbitrageSignal = defineCreateObjectAction({
  objectType: objArbitrageSignal,
  apiName: "publish-arbitrage-signal",
  displayName: "Publish Arbitrage Signal",
  description: "Proposal-only signal publication. The action fixes execution to none and keeps executionEnabled false.",
  primaryKeyOption: "userInput",
  nonParameterMappings: {
    execution: { type: "staticValue", staticValue: { type: "string", string: "none" } },
    paperPnlLabel: { type: "staticValue", staticValue: { type: "string", string: "estimation" } },
    executionEnabled: { type: "staticValue", staticValue: { type: "boolean", boolean: false } },
    complianceFrameworks: { type: "staticValue", staticValue: { type: "string", string: "NoExecution,EducationalOnly" } },
  },
  parameterConfiguration: {
    status: { required: true, allowedValues: closedOneOf("proposed", "published") },
  },
});

export const actionCreateTradeDesignDraft = defineCreateObjectAction({
  objectType: objTradeDesign,
  apiName: "create-trade-design-draft",
  displayName: "Create Trade Design Draft",
  description: "Create a design-only draft for review. Live activation requires owner approval; execution is none.",
  primaryKeyOption: "userInput",
  excludedProperties: ["reviewNote", "reviewedAt"],
  nonParameterMappings: {
    killSwitch: { type: "staticValue", staticValue: { type: "boolean", boolean: false } },
    requiresOwner: { type: "staticValue", staticValue: { type: "boolean", boolean: true } },
    execution: { type: "staticValue", staticValue: { type: "string", string: "none" } },
    state: { type: "staticValue", staticValue: { type: "string", string: "draft" } },
    executionEnabled: { type: "staticValue", staticValue: { type: "boolean", boolean: false } },
    complianceFrameworks: { type: "staticValue", staticValue: { type: "string", string: "NoExecution,EducationalOnly" } },
    createdAt: { type: "currentTime" },
  },
  parameterConfiguration: {
    side: { required: true, allowedValues: closedOneOf("buy", "sell", "research", "unspecified") },
  },
});

export const actionReviewTradeDesignDraft = defineModifyObjectAction({
  objectType: objTradeDesign,
  apiName: "review-trade-design-draft",
  displayName: "Review Trade Design Draft",
  description: "Record review of a design-only draft. Review never activates execution and never clears the owner gate.",
  excludedProperties: ["tradeDesignId", "signalId", "marketId", "venue", "venueId", "asset", "side", "quantity", "limitPrice", "maxNotional", "feeAssumptionBps", "slippageAssumptionBps", "killSwitch", "execution", "createdAt", "executionEnabled", "complianceFrameworks"],
  nonParameterMappings: {
    requiresOwner: { type: "staticValue", staticValue: { type: "boolean", boolean: true } },
    executionEnabled: { type: "staticValue", staticValue: { type: "boolean", boolean: false } },
  },
  parameterConfiguration: {
    state: { required: true, allowedValues: closedOneOf("reviewed", "rejected") },
  },
  parameterOrdering: ["objectToModifyParameter", "state", "reviewNote", "reviewedAt"],
});

export const actionRecordDonationIntake = defineCreateObjectAction({
  objectType: objDonationIntake,
  apiName: "record-donation-intake",
  displayName: "Record Donation Intake",
  description: "ADR 0033 design-layer record of a donation receipt. No wallet, signing key, or live rail is bound.",
  primaryKeyOption: "userInput",
  excludedProperties: ["liveRail", "requiresOwner", "executionEnabled"],
  nonParameterMappings: {
    liveRail: { type: "staticValue", staticValue: { type: "boolean", boolean: false } },
    requiresOwner: { type: "staticValue", staticValue: { type: "boolean", boolean: true } },
    executionEnabled: { type: "staticValue", staticValue: { type: "boolean", boolean: false } },
  },
  parameterConfiguration: {
    status: { required: true, allowedValues: closedOneOf("recorded", "unknown") },
  },
});

export const actionAllocateRevenue = defineCreateObjectAction({
  objectType: objRevenueAllocation,
  apiName: "allocate-revenue",
  displayName: "Allocate Revenue",
  description: "ADR 0033 design-layer allocation of a donation receipt to running cost or relief pool. No live money movement.",
  primaryKeyOption: "userInput",
  excludedProperties: ["liveRail", "requiresOwner", "executionEnabled"],
  nonParameterMappings: {
    liveRail: { type: "staticValue", staticValue: { type: "boolean", boolean: false } },
    requiresOwner: { type: "staticValue", staticValue: { type: "boolean", boolean: true } },
    executionEnabled: { type: "staticValue", staticValue: { type: "boolean", boolean: false } },
  },
  parameterConfiguration: {
    purpose: { required: true, allowedValues: closedOneOf("runningCost", "reliefPool") },
    status: { required: true, allowedValues: closedOneOf("recorded", "unknown") },
  },
});

// ADR 0057 (AWAI-4556) Phase B gate recording actions. Every guard is a static
// non-parameter value: callers cannot override execution, owner, kill switch,
// or executionEnabled. These actions record gate inputs only; none activates
// execution and none can release the kill switch.
export const actionRecordGateEvaluation = defineCreateObjectAction({
  objectType: objGateEvaluation,
  apiName: "record-gate-evaluation",
  displayName: "Record Gate Evaluation",
  description: "Record one Phase B gate evaluation. Missing or unknown evidence stays not-ready; a ready result never grants execution.",
  primaryKeyOption: "userInput",
  excludedProperties: ["executionEnabled", "requiresOwner"],
  nonParameterMappings: {
    schemaVersion: { type: "staticValue", staticValue: { type: "string", string: "awai-arb.phase-b-gate.v1" } },
    executionEnabled: { type: "staticValue", staticValue: { type: "boolean", boolean: false } },
    requiresOwner: { type: "staticValue", staticValue: { type: "boolean", boolean: true } },
  },
  parameterConfiguration: {
    gate: { required: true, allowedValues: closedOneOf("G0", "G1", "G2", "G3", "G4", "G5", "S3") },
    status: { required: true, allowedValues: closedOneOf("satisfied", "missing", "unknown", "failed") },
  },
});

export const actionDefineCapPolicy = defineCreateObjectAction({
  objectType: objCapPolicy,
  apiName: "define-cap-policy",
  displayName: "Define Cap Policy",
  description: "Record a Phase B cap policy draft with per-trade, daily and total exposure limits. Limits are governed values; agents cannot change them and execution stays disabled.",
  primaryKeyOption: "userInput",
  excludedProperties: ["requiresOwner", "executionEnabled"],
  nonParameterMappings: {
    requiresOwner: { type: "staticValue", staticValue: { type: "boolean", boolean: true } },
    executionEnabled: { type: "staticValue", staticValue: { type: "boolean", boolean: false } },
  },
  parameterConfiguration: {
    status: { required: true, allowedValues: closedOneOf("draft", "active", "revoked", "unknown") },
  },
});

export const actionRegisterAllowlistEntry = defineCreateObjectAction({
  objectType: objAllowlistEntry,
  apiName: "register-allowlist-entry",
  displayName: "Register Allowlist Entry",
  description: "Record a Phase B venue or asset allowlist entry. Only active entries are usable; adding or removing entries stays with the owner and execution stays disabled.",
  primaryKeyOption: "userInput",
  excludedProperties: ["requiresOwner", "executionEnabled"],
  nonParameterMappings: {
    requiresOwner: { type: "staticValue", staticValue: { type: "boolean", boolean: true } },
    executionEnabled: { type: "staticValue", staticValue: { type: "boolean", boolean: false } },
  },
  parameterConfiguration: {
    kind: { required: true, allowedValues: closedOneOf("venue", "asset") },
    status: { required: true, allowedValues: closedOneOf("active", "inactive", "revoked", "unknown") },
  },
});

export const actionRecordKillSwitch = defineCreateObjectAction({
  objectType: objKillSwitch,
  apiName: "record-kill-switch",
  displayName: "Record Kill Switch",
  description: "Record a Phase B kill switch state. Engaged (off) is the default. Releasing it requires an owner decision and remains outside agent automation.",
  primaryKeyOption: "userInput",
  excludedProperties: ["requiresOwner", "executionEnabled"],
  nonParameterMappings: {
    requiresOwner: { type: "staticValue", staticValue: { type: "boolean", boolean: true } },
    executionEnabled: { type: "staticValue", staticValue: { type: "boolean", boolean: false } },
  },
  parameterConfiguration: {
    state: { required: true, allowedValues: closedOneOf("engaged", "released") },
  },
});

export const actionRequestActivation = defineCreateObjectAction({
  objectType: objActivationRequest,
  apiName: "request-activation",
  displayName: "Request Activation",
  description: "Record an owner-gated Phase B activation request with ADR approval, S3 gate receipt and legal review references. The action never enables execution; execution stays none and executionEnabled stays false.",
  primaryKeyOption: "userInput",
  excludedProperties: ["requiresOwner", "execution", "executionEnabled"],
  nonParameterMappings: {
    requiresOwner: { type: "staticValue", staticValue: { type: "boolean", boolean: true } },
    execution: { type: "staticValue", staticValue: { type: "string", string: "none" } },
    executionEnabled: { type: "staticValue", staticValue: { type: "boolean", boolean: false } },
  },
  parameterConfiguration: {
    status: { required: true, allowedValues: closedOneOf("requested", "evaluated", "rejected") },
  },
});

export const actionToggleCronJob = defineCreateObjectAction({
  objectType: objCronJob,
  apiName: "toggle-cron-job",
  displayName: "Toggle Cron Job",
  description: "Enables or disables a scheduled cron job within the bot profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobName: reqStr(),
    scheduleExpression: reqStr(),
    enabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveEvidenceArtifact = defineCreateObjectAction({
  objectType: objEvidenceArtifact,
  apiName: "archive-evidence-artifact",
  displayName: "Archive Evidence Artifact",
  description: "Marks an evidence artifact as archived, removing it from active review queues.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    artifactType: reqStr(),
    capturedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateWorkerInvariants = defineCreateObjectAction({
  objectType: objWorkerFacade,
  apiName: "validate-worker-invariants",
  displayName: "Validate Worker Invariants",
  description: "Runs invariant checks on the worker facade and updates the validation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platform: reqStr(),
    buildTarget: reqStr(),
    lastValidatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
