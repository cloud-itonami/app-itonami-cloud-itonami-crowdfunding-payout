import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace adjustHoldbackPercent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amount: {
      displayName: 'Amount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    gateCondition: {
      displayName: 'GateCondition';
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
    holdbackPercent: {
      displayName: 'HoldbackPercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    isReleased: {
      displayName: 'IsReleased';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    releasedAt: {
      displayName: 'ReleasedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    trancheIndex: {
      displayName: 'TrancheIndex';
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
   * Modifies the holdback percentage on a tranche to reflect updated refund risk assessment, appending the change to the audit ledger.
   */
  export interface Params {
    readonly amount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateCondition: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holdbackPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly isReleased?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly releasedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly trancheIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modifies the holdback percentage on a tranche to reflect updated refund risk assessment, appending the change to the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: adjustHoldbackPercent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<adjustHoldbackPercent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modifies the holdback percentage on a tranche to reflect updated refund risk assessment, appending the change to the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} amount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateCondition
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [holdbackPercent]
 * @param {ActionParam.PrimitiveType<"boolean">} [isReleased]
 * @param {ActionParam.PrimitiveType<"timestamp">} [releasedAt]
 * @param {ActionParam.PrimitiveType<"integer">} trancheIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface adjustHoldbackPercent extends ActionDefinition<adjustHoldbackPercent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'adjustHoldbackPercent';
    description: 'Modifies the holdback percentage on a tranche to reflect updated refund risk assessment, appending the change to the audit ledger.';
    displayName: 'Adjust Holdback Percent';
    modifiedEntities: {
      PayoutTranche: {
        created: true;
        modified: false;
      };
    };
    parameters: adjustHoldbackPercent.ParamsDefinition;
    rid: 'ri.action.adjust-holdback-percent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'adjust-holdback-percent';

    signatures: adjustHoldbackPercent.Signatures;
  };
  apiName: 'adjustHoldbackPercent';
  type: 'action';
  unsanitizedApiName: 'adjust-holdback-percent';
  osdkMetadata: typeof $osdkMetadata;
}

export const adjustHoldbackPercent: adjustHoldbackPercent = {
  apiName: 'adjustHoldbackPercent',
  type: 'action',
  unsanitizedApiName: 'adjust-holdback-percent',
  osdkMetadata: $osdkMetadata,
};
