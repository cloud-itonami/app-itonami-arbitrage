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
  description: "Common governed interface for cloud-itonami/app-itonami-arbitrage under ADR-2608130100 and ADR-0093.",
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

export const objPriceObservation = defineObject({
  apiName: "PriceObservation",
  displayName: "Price Observation",
  pluralDisplayName: "Price Observations",
  description: "A single recorded price-difference data point captured by the awai-arb bot via public GET requests.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetSymbol: str(),
    observedPrice: dbl(),
    observedAt: ts(),
    sourceEndpoint: str(),
    isPrivate: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeasurementRun = defineObject({
  apiName: "MeasurementRun",
  displayName: "Measurement Run",
  pluralDisplayName: "Measurement Runs",
  description: "A single execution of the arb_measure.py script that produces a batch of price observations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runTimestamp: ts(),
    observationCount: int(),
    status: str(),
    durationSeconds: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBotProfile = defineObject({
  apiName: "BotProfile",
  displayName: "Bot Profile",
  pluralDisplayName: "Bot Profiles",
  description: "The awai-arb itonami agent profile that governs the resident observation bot's behaviour and scheduling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    rail: str(),
    isActive: bool(),
    convertedAt: ts(),
    neverTrades: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCronJob = defineObject({
  apiName: "CronJob",
  displayName: "Cron Job",
  pluralDisplayName: "Cron Jobs",
  description: "A scheduled job entry in the bot's cron configuration that triggers measurement runs or summaries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobName: str(),
    scheduleExpression: str(),
    targetScript: str(),
    isEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceArtifact = defineObject({
  apiName: "EvidenceArtifact",
  displayName: "Evidence Artifact",
  pluralDisplayName: "Evidence Artifacts",
  description: "A documentation artifact (screenshot, markdown note, or log) that records the state or outcome of an observation or measurement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactType: str(),
    filePath: str(),
    capturedAt: ts(),
    ticketRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerFacade = defineObject({
  apiName: "WorkerFacade",
  displayName: "Worker Facade",
  pluralDisplayName: "Worker Facades",
  description: "The Cloudflare Worker edge facade that serves as the thin HTTP entry point for the application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    runtime: str(),
    holdsStrategy: bool(),
    holdsMarketData: bool(),
    holdsPosition: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducesObservations = defineLink({
  apiName: "producesObservations",
  one: {
    object: objMeasurementRun,
    metadata: {
      apiName: "producedObservations",
      displayName: "producedObservations",
      pluralDisplayName: "producedObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPriceObservation,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernsProfile = defineLink({
  apiName: "governsProfile",
  one: {
    object: objBotProfile,
    metadata: {
      apiName: "scheduledJobs",
      displayName: "scheduledJobs",
      pluralDisplayName: "scheduledJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCronJob,
    metadata: {
      apiName: "governingProfile",
      displayName: "governingProfile",
      pluralDisplayName: "governingProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDocumentsRun = defineLink({
  apiName: "documentsRun",
  one: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "documentedRuns",
      displayName: "documentedRuns",
      pluralDisplayName: "documentedRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeasurementRun,
    metadata: {
      apiName: "documentingArtifact",
      displayName: "documentingArtifact",
      pluralDisplayName: "documentingArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHostsFacade = defineLink({
  apiName: "hostsFacade",
  one: {
    object: objBotProfile,
    metadata: {
      apiName: "hostedFacades",
      displayName: "hostedFacades",
      pluralDisplayName: "hostedFacades",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerFacade,
    metadata: {
      apiName: "hostingProfile",
      displayName: "hostingProfile",
      pluralDisplayName: "hostingProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservesAsset = defineLink({
  apiName: "observesAsset",
  one: {
    object: objPriceObservation,
    metadata: {
      apiName: "observedInRuns",
      displayName: "observedInRuns",
      pluralDisplayName: "observedInRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeasurementRun,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRecordPriceObservation = defineCreateObjectAction({
  objectType: objPriceObservation,
  apiName: "record-price-observation",
  displayName: "Record Price Observation",
  description: "Create a new price observation record from a public GET fetch, enforcing the private-observation invariant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetSymbol: reqStr(),
    observedPrice: reqDbl(),
    observedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateMeasurementRun = defineCreateObjectAction({
  objectType: objMeasurementRun,
  apiName: "initiate-measurement-run",
  displayName: "Initiate Measurement Run",
  description: "Start a new measurement run by invoking arb_measure.py and tracking its lifecycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runTimestamp: reqTs(),
    observationCount: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleCronJob = defineCreateObjectAction({
  objectType: objCronJob,
  apiName: "toggle-cron-job",
  displayName: "Toggle Cron Job",
  description: "Enable or disable a scheduled cron job within the bot profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobName: reqStr(),
    scheduleExpression: reqStr(),
    targetScript: reqStr(),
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
  description: "Mark an evidence artifact as archived and link it to a completed measurement run.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactType: reqStr(),
    filePath: reqStr(),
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
  description: "Assert that the worker facade holds no strategy, no market data, and no position.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    runtime: reqStr(),
    holdsStrategy: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
