import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advancePhaseGate {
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
    enteredAt: {
      displayName: 'EnteredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    gateFactsSnapshot: {
      displayName: 'GateFactsSnapshot';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCurrent: {
      displayName: 'IsCurrent';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    phaseNumber: {
      displayName: 'PhaseNumber';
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
   * Transitions the campaign's payout lifecycle from one phase to the next (0→1→2→3), snapshotting gate-facts at entry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enteredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateFactsSnapshot?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCurrent: ActionParam.PrimitiveType<'boolean'>;

    readonly phaseNumber: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions the campaign's payout lifecycle from one phase to the next (0→1→2→3), snapshotting gate-facts at entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advancePhaseGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advancePhaseGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions the campaign's payout lifecycle from one phase to the next (0→1→2→3), snapshotting gate-facts at entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enteredAt
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [gateFactsSnapshot]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCurrent
 * @param {ActionParam.PrimitiveType<"integer">} phaseNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advancePhaseGate extends ActionDefinition<advancePhaseGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advancePhaseGate';
    description: "Transitions the campaign's payout lifecycle from one phase to the next (0→1→2→3), snapshotting gate-facts at entry.";
    displayName: 'Advance Phase Gate';
    modifiedEntities: {
      PayoutPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: advancePhaseGate.ParamsDefinition;
    rid: 'ri.action.advance-phase-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-phase-gate';

    signatures: advancePhaseGate.Signatures;
  };
  apiName: 'advancePhaseGate';
  type: 'action';
  unsanitizedApiName: 'advance-phase-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const advancePhaseGate: advancePhaseGate = {
  apiName: 'advancePhaseGate',
  type: 'action',
  unsanitizedApiName: 'advance-phase-gate',
  osdkMetadata: $osdkMetadata,
};
