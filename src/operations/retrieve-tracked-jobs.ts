import { Operation, TOperationName } from '../core';
import { ArrayWorkflowMapper } from '../mappers';
import { TRetrieveTrackedJobsParams, TTrackedJob } from '../types';

/**
 * Read one stage of the account's LinkedIn job tracker. A stage records where a job sits in the
 * tracker, not what reached the employer: `applied` holds jobs LinkedIn saw an application start
 * for AND jobs `setJobStage` moved there, which submits nothing.
 */
export class RetrieveTrackedJobs extends Operation<TRetrieveTrackedJobsParams, Array<TTrackedJob>> {
  public override readonly operationName: TOperationName = 'retrieveTrackedJobs';
  protected override readonly mapper = new ArrayWorkflowMapper<
    TRetrieveTrackedJobsParams,
    TTrackedJob
  >('st.retrieveTrackedJobs');
}
