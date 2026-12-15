import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyInnAgainstEgrul {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    inn: {
      displayName: 'Inn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    innVerified: {
      displayName: 'InnVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    legalForm: {
      displayName: 'LegalForm';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registryId: {
      displayName: 'RegistryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Verifies the entity's INN against the Russian Federal Tax Service EGRUL registry and updates the innVerified flag.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inn: ActionParam.PrimitiveType<'string'>;

    readonly innVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly legalForm: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies the entity's INN against the Russian Federal Tax Service EGRUL registry and updates the innVerified flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyInnAgainstEgrul.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyInnAgainstEgrul.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies the entity's INN against the Russian Federal Tax Service EGRUL registry and updates the innVerified flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inn
 * @param {ActionParam.PrimitiveType<"boolean">} [innVerified]
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"string">} legalForm
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"string">} [registryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyInnAgainstEgrul extends ActionDefinition<verifyInnAgainstEgrul.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyInnAgainstEgrul';
    description: "Verifies the entity's INN against the Russian Federal Tax Service EGRUL registry and updates the innVerified flag.";
    displayName: 'Verify INN Against EGRUL';
    modifiedEntities: {
      RegisteredEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyInnAgainstEgrul.ParamsDefinition;
    rid: 'ri.action.verify-inn-against-egrul';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-inn-against-egrul';

    signatures: verifyInnAgainstEgrul.Signatures;
  };
  apiName: 'verifyInnAgainstEgrul';
  type: 'action';
  unsanitizedApiName: 'verify-inn-against-egrul';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyInnAgainstEgrul: verifyInnAgainstEgrul = {
  apiName: 'verifyInnAgainstEgrul',
  type: 'action',
  unsanitizedApiName: 'verify-inn-against-egrul',
  osdkMetadata: $osdkMetadata,
};
