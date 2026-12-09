import { Operation, TOperationName } from '../core';
import { VoidWorkflowMapper } from '../mappers';
import { TUnfollowCompanyParams } from '../types';

export class UnfollowCompany extends Operation<TUnfollowCompanyParams, void> {
  public override readonly operationName: TOperationName = 'unfollowCompany';
  protected override readonly mapper = new VoidWorkflowMapper<TUnfollowCompanyParams>(
    'st.unfollowCompany',
  );
}
