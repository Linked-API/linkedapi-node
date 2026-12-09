import { Operation, TOperationName } from '../core';
import { VoidWorkflowMapper } from '../mappers';
import { TFollowCompanyParams } from '../types';

export class FollowCompany extends Operation<TFollowCompanyParams, void> {
  public override readonly operationName: TOperationName = 'followCompany';
  protected override readonly mapper = new VoidWorkflowMapper<TFollowCompanyParams>(
    'st.followCompany',
  );
}
