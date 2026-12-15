export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-rus" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iso3166rusmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Rus" as const;
export const ONTOLOGY_DISPLAY_NAME = "Russian Federation Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governs the public-sector market-entry, procurement, and regional-culture compliance lifecycle for the Russian Federation (ISO3166 RUS), tracking entity registration, statute verification, market-entr" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iso3166-rus-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegisteredEntity": "entityId",
  "StatuteRecord": "statuteId",
  "MarketEntryPhase": "phaseId",
  "CultureCatalogEntry": "catalogEntryId",
  "ComplianceRegistry": "registryId",
  "GovernanceDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "verify-inn-against-egrul": {
    "objectType": "RegisteredEntity",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "issue-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "register-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "catalogEntryId"
  },
  "sync-compliance-registry": {
    "objectType": "ComplianceRegistry",
    "primaryKey": "registryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
