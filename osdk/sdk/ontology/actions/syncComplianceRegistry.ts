import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncComplianceRegistry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerActive: {
      displayName: 'AuditLedgerActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    catalogEntryId: {
      displayName: 'CatalogEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registryId: {
      displayName: 'RegistryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalEntities: {
      displayName: 'TotalEntities';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Synchronizes the compliance registry with upstream source systems and updates the lastSyncedAt timestamp.
   */
  export interface Params {
    readonly auditLedgerActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly catalogEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly lastSyncedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly registryId: ActionParam.PrimitiveType<'string'>;

    readonly totalEntities: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Synchronizes the compliance registry with upstream source systems and updates the lastSyncedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncComplianceRegistry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncComplianceRegistry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Synchronizes the compliance registry with upstream source systems and updates the lastSyncedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [auditLedgerActive]
 * @param {ActionParam.PrimitiveType<"string">} [catalogEntryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"timestamp">} lastSyncedAt
 * @param {ActionParam.PrimitiveType<"string">} registryId
 * @param {ActionParam.PrimitiveType<"integer">} totalEntities
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncComplianceRegistry extends ActionDefinition<syncComplianceRegistry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncComplianceRegistry';
    description: 'Synchronizes the compliance registry with upstream source systems and updates the lastSyncedAt timestamp.';
    displayName: 'Sync Compliance Registry';
    modifiedEntities: {
      ComplianceRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: syncComplianceRegistry.ParamsDefinition;
    rid: 'ri.action.sync-compliance-registry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-compliance-registry';

    signatures: syncComplianceRegistry.Signatures;
  };
  apiName: 'syncComplianceRegistry';
  type: 'action';
  unsanitizedApiName: 'sync-compliance-registry';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncComplianceRegistry: syncComplianceRegistry = {
  apiName: 'syncComplianceRegistry',
  type: 'action',
  unsanitizedApiName: 'sync-compliance-registry',
  osdkMetadata: $osdkMetadata,
};
