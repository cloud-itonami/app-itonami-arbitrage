export const REPO_FULL_NAME = "cloud-itonami/app-itonami-arbitrage" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-arbitrage-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.awaiarbitrageobservation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiArbitrage" as const;
export const ONTOLOGY_DISPLAY_NAME = "Awai Arbitrage Observation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Private price-difference observation domain for spot crypto and non-financial assets, modelling the resident bot, its measurement pipeline, and the evidence trail it records on a single Mac." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/awai-arbitrage-observation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PriceObservation": "entityId",
  "MeasurementRun": "entityId",
  "BotProfile": "entityId",
  "CronJob": "entityId",
  "EvidenceArtifact": "entityId",
  "WorkerFacade": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-price-observation": {
    "objectType": "PriceObservation",
    "primaryKey": "entityId"
  },
  "initiate-measurement-run": {
    "objectType": "MeasurementRun",
    "primaryKey": "entityId"
  },
  "toggle-cron-job": {
    "objectType": "CronJob",
    "primaryKey": "entityId"
  },
  "archive-evidence-artifact": {
    "objectType": "EvidenceArtifact",
    "primaryKey": "entityId"
  },
  "validate-worker-invariants": {
    "objectType": "WorkerFacade",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
