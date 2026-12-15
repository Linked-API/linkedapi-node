import { Operation, TOperationName } from '../core';
import { ArrayWorkflowMapper } from '../mappers/array-workflow-mapper';
import { TRetrieveThreadsParams, TThreadSummary } from '../types';

export class RetrieveThreads extends Operation<TRetrieveThreadsParams, Array<TThreadSummary>> {
  public override readonly operationName: TOperationName = 'retrieveThreads';
  protected override readonly mapper = new ArrayWorkflowMapper<
    TRetrieveThreadsParams,
    TThreadSummary
  >('st.retrieveThreads');
}
