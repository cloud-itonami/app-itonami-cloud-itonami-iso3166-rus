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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-rus under ADR-2608130100 and ADR-0093.",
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

export const objRegisteredEntity = defineObject({
  apiName: "RegisteredEntity",
  displayName: "Registered Entity",
  pluralDisplayName: "Registered Entitys",
  description: "A legal entity registered for public-sector market entry in the Russian Federation, tracked by INN and ISO3166 country code.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inn: str(),
    iso3166Code: str(),
    legalForm: str(),
    registrationDate: ts(),
    innVerified: bool(),
    registryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteRecord = defineObject({
  apiName: "StatuteRecord",
  displayName: "Statute Record",
  pluralDisplayName: "Statute Records",
  description: "A statute or regulatory instrument applicable to market-entry compliance, sourced from official Russian legal databases.",
  primaryKeyPropertyApiName: "statuteId",
  titlePropertyApiName: "statuteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statuteId: str(),
    statuteCode: str(),
    effectiveDate: ts(),
    sourceUrl: str(),
    retrievedAt: ts(),
    summaryText: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A discrete phase in the market-entry compliance lifecycle for an entity, governed by the compliance governor.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    governorDecision: str(),
    entityId: str(),
    statuteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "An entry in the national regional-culture catalog for Russia, covering dishes, protected products, beverages, crafts, festivals, and heritage sites.",
  primaryKeyPropertyApiName: "catalogEntryId",
  titlePropertyApiName: "catalogEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogEntryId: str(),
    category: str(),
    nameRu: str(),
    nameEn: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceRegistry = defineObject({
  apiName: "ComplianceRegistry",
  displayName: "Compliance Registry",
  pluralDisplayName: "Compliance Registrys",
  description: "The authoritative registry tracking all market-entry compliance records and their governance state.",
  primaryKeyPropertyApiName: "registryId",
  titlePropertyApiName: "registryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryId: str(),
    iso3166Code: str(),
    totalEntities: int(),
    lastSyncedAt: ts(),
    auditLedgerActive: bool(),
    catalogEntryId: str(),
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
  description: "A decision issued by the market-entry compliance governor regarding an entity's compliance status.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    rationale: str(),
    decidedAt: ts(),
    automated: bool(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityHasMarketEntryPhase = defineLink({
  apiName: "entityHasMarketEntryPhase",
  one: {
    object: objRegisteredEntity,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "entity",
      displayName: "entity",
      pluralDisplayName: "entity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMarketEntryPhaseGovernedByDecision = defineLink({
  apiName: "marketEntryPhaseGovernedByDecision",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkStatuteAppliesToPhase = defineLink({
  apiName: "statuteAppliesToPhase",
  one: {
    object: objStatuteRecord,
    metadata: {
      apiName: "applicablePhases",
      displayName: "applicablePhases",
      pluralDisplayName: "applicablePhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "statute",
      displayName: "statute",
      pluralDisplayName: "statute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "statuteId",
});

export const linkRegistryTracksEntity = defineLink({
  apiName: "registryTracksEntity",
  one: {
    object: objComplianceRegistry,
    metadata: {
      apiName: "trackedEntities",
      displayName: "trackedEntities",
      pluralDisplayName: "trackedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegisteredEntity,
    metadata: {
      apiName: "registry",
      displayName: "registry",
      pluralDisplayName: "registry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registryId",
});

export const linkCatalogEntryBelongsToCountry = defineLink({
  apiName: "catalogEntryBelongsToCountry",
  one: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceRegistry,
    metadata: {
      apiName: "registry",
      displayName: "registry",
      pluralDisplayName: "registry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "catalogEntryId",
});

export const actionVerifyInnAgainstEgrul = defineCreateObjectAction({
  objectType: objRegisteredEntity,
  apiName: "verify-inn-against-egrul",
  displayName: "Verify INN Against EGRUL",
  description: "Verifies the entity's INN against the Russian Federal Tax Service EGRUL registry and updates the innVerified flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inn: reqStr(),
    iso3166Code: reqStr(),
    legalForm: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transitions a market-entry phase to the next status (in-progress to completed or blocked to in-progress).",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "issue-governance-decision",
  displayName: "Issue Governance Decision",
  description: "Records a new governance decision for a market-entry phase, citing applicable statutes.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCultureCatalogEntry = defineCreateObjectAction({
  objectType: objCultureCatalogEntry,
  apiName: "register-culture-catalog-entry",
  displayName: "Register Culture Catalog Entry",
  description: "Adds a new entry to the national regional-culture catalog with mandatory source URL and retrieval timestamp.",
  status: "active",
  parameterConfiguration: {
    catalogEntryId: reqStr(),
    category: reqStr(),
    nameRu: reqStr(),
    nameEn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncComplianceRegistry = defineCreateObjectAction({
  objectType: objComplianceRegistry,
  apiName: "sync-compliance-registry",
  displayName: "Sync Compliance Registry",
  description: "Synchronizes the compliance registry with upstream source systems and updates the lastSyncedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    registryId: reqStr(),
    iso3166Code: reqStr(),
    totalEntities: reqInt(),
    lastSyncedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
