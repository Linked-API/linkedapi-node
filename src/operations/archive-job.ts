import { Operation, TOperationName } from '../core';
import { VoidWorkflowMapper } from '../mappers';
import { TArchiveJobParams } from '../types';

/**
 * Move a tracked job to the archived stage. Archiving a job that is already archived succeeds and
 * changes nothing, and an archived job keeps its applied stamp.
 */
export class ArchiveJob extends Operation<TArchiveJobParams, void> {
  public override readonly operationName: TOperationName = 'archiveJob';
  protected override readonly mapper = new VoidWorkflowMapper<TArchiveJobParams>('st.archiveJob');
}
