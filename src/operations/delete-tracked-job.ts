import { Operation, TOperationName } from '../core';
import { VoidWorkflowMapper } from '../mappers';
import { TDeleteTrackedJobParams } from '../types';

/**
 * Remove a job from the job tracker. LinkedIn treats this as permanent: the job leaves the
 * tracker from whichever stage it was in, and its applied stamp is lost.
 */
export class DeleteTrackedJob extends Operation<TDeleteTrackedJobParams, void> {
  public override readonly operationName: TOperationName = 'deleteTrackedJob';
  protected override readonly mapper = new VoidWorkflowMapper<TDeleteTrackedJobParams>(
    'st.deleteTrackedJob',
  );
}
