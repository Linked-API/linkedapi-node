import { Operation, TOperationName } from '../core';
import { VoidWorkflowMapper } from '../mappers';
import { TSetJobStageParams } from '../types';

/**
 * Move a tracked job to another stage. It records a stage and submits no application, whatever
 * the stage is called. Pass `currentStage` when you know it: that stage is searched first, and
 * the rest are still searched after it, so a wrong value only costs time.
 */
export class SetJobStage extends Operation<TSetJobStageParams, void> {
  public override readonly operationName: TOperationName = 'setJobStage';
  protected override readonly mapper = new VoidWorkflowMapper<TSetJobStageParams>('st.setJobStage');
}
