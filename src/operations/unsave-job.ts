import { Operation, TOperationName } from '../core';
import { VoidWorkflowMapper } from '../mappers';
import { TUnsaveJobParams } from '../types';

/**
 * Unsave a job, taking it out of the job tracker. Unsaving a job that is not saved succeeds and
 * changes nothing; a job that had reached `applied` loses its applied stamp.
 */
export class UnsaveJob extends Operation<TUnsaveJobParams, void> {
  public override readonly operationName: TOperationName = 'unsaveJob';
  protected override readonly mapper = new VoidWorkflowMapper<TUnsaveJobParams>('st.unsaveJob');
}
