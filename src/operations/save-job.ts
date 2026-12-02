import { Operation, TOperationName } from '../core';
import { VoidWorkflowMapper } from '../mappers';
import { TSaveJobParams } from '../types';

/**
 * Save a job, which is what puts it in the job tracker. Saving a job that is already saved
 * succeeds and changes nothing else, except that a job re-saved after it reached `applied` loses
 * its applied stamp.
 */
export class SaveJob extends Operation<TSaveJobParams, void> {
  public override readonly operationName: TOperationName = 'saveJob';
  protected override readonly mapper = new VoidWorkflowMapper<TSaveJobParams>('st.saveJob');
}
