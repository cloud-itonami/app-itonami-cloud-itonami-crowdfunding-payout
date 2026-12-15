import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateReleaseGate {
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
   * Derives whether a tranche's gate condition is satisfied by evaluating current fulfilment records and phase state, producing an audit ledger entry.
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
     * Derives whether a tranche's gate condition is satisfied by evaluating current fulfilment records and phase state, producing an audit ledger entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateReleaseGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateReleaseGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Derives whether a tranche's gate condition is satisfied by evaluating current fulfilment records and phase state, producing an audit ledger entry.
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
export interface evaluateReleaseGate extends ActionDefinition<evaluateReleaseGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateReleaseGate';
    description: "Derives whether a tranche's gate condition is satisfied by evaluating current fulfilment records and phase state, producing an audit ledger entry.";
    displayName: 'Evaluate Release Gate';
    modifiedEntities: {
      PayoutTranche: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateReleaseGate.ParamsDefinition;
    rid: 'ri.action.evaluate-release-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-release-gate';

    signatures: evaluateReleaseGate.Signatures;
  };
  apiName: 'evaluateReleaseGate';
  type: 'action';
  unsanitizedApiName: 'evaluate-release-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateReleaseGate: evaluateReleaseGate = {
  apiName: 'evaluateReleaseGate',
  type: 'action',
  unsanitizedApiName: 'evaluate-release-gate',
  osdkMetadata: $osdkMetadata,
};
