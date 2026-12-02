import { Operation, TOperationName } from '../core';
import { VoidWorkflowMapper } from '../mappers';
import { TUnarchiveJobParams } from '../types';

/**
 * Take a job out of the archived stage into the stage you name. A job already in that stage
 * succeeds; any other job that is not archived fails with `jobNotArchived`.
 */
export class UnarchiveJob extends Operation<TUnarchiveJobParams, void> {
  public override readonly operationName: TOperationName = 'unarchiveJob';
  protected override readonly mapper = new VoidWorkflowMapper<TUnarchiveJobParams>(
    'st.unarchiveJob',
  );
}
