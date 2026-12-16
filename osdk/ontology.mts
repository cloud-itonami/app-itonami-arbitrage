import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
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

export const objPriceObservation = defineObject({
  apiName: "PriceObservation",
  displayName: "Price Observation",
  pluralDisplayName: "Price Observations",
  description: "A single recorded price point for a spot asset on a specific exchange at a specific time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetSymbol: str(),
    exchangeName: str(),
    observedPrice: dbl(),
    observedAt: ts(),
    isPrivate: bool(),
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

export const linkMeasurementRunProducesObservation = defineLink({
  apiName: "measurementRunProducesObservation",
  one: {
    object: objMeasurementRun,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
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

export const actionRecordPriceObservation = defineCreateObjectAction({
  objectType: objPriceObservation,
  apiName: "record-price-observation",
  displayName: "Record Price Observation",
  description: "Appends a new price observation to the current active measurement run with asset, exchange, and price data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetSymbol: reqStr(),
    exchangeName: reqStr(),
    observedPrice: reqDbl(),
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
