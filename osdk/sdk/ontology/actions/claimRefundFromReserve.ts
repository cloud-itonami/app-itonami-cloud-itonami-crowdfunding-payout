import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace claimRefundFromReserve {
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
    isLocked: {
      displayName: 'IsLocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    refundClaimedAmount: {
      displayName: 'RefundClaimedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    releasedAmount: {
      displayName: 'ReleasedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reservedAmount: {
      displayName: 'ReservedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reserveExpiryAt: {
      displayName: 'ReserveExpiryAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Records a backer refund claim against the campaign's refund reserve, reducing the reserved amount and appending to the audit ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly refundClaimedAmount: ActionParam.PrimitiveType<'double'>;

    readonly releasedAmount: ActionParam.PrimitiveType<'double'>;

    readonly reservedAmount: ActionParam.PrimitiveType<'double'>;

    readonly reserveExpiryAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a backer refund claim against the campaign's refund reserve, reducing the reserved amount and appending to the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: claimRefundFromReserve.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<claimRefundFromReserve.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a backer refund claim against the campaign's refund reserve, reducing the reserved amount and appending to the audit ledger.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isLocked]
 * @param {ActionParam.PrimitiveType<"double">} refundClaimedAmount
 * @param {ActionParam.PrimitiveType<"double">} releasedAmount
 * @param {ActionParam.PrimitiveType<"double">} reservedAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [reserveExpiryAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface claimRefundFromReserve extends ActionDefinition<claimRefundFromReserve.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'claimRefundFromReserve';
    description: "Records a backer refund claim against the campaign's refund reserve, reducing the reserved amount and appending to the audit ledger.";
    displayName: 'Claim Refund From Reserve';
    modifiedEntities: {
      RefundReserve: {
        created: true;
        modified: false;
      };
    };
    parameters: claimRefundFromReserve.ParamsDefinition;
    rid: 'ri.action.claim-refund-from-reserve';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'claim-refund-from-reserve';

    signatures: claimRefundFromReserve.Signatures;
  };
  apiName: 'claimRefundFromReserve';
  type: 'action';
  unsanitizedApiName: 'claim-refund-from-reserve';
  osdkMetadata: typeof $osdkMetadata;
}

export const claimRefundFromReserve: claimRefundFromReserve = {
  apiName: 'claimRefundFromReserve',
  type: 'action',
  unsanitizedApiName: 'claim-refund-from-reserve',
  osdkMetadata: $osdkMetadata,
};
