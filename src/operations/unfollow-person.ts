import { Operation, TOperationName } from '../core';
import { VoidWorkflowMapper } from '../mappers';
import { TUnfollowPersonParams } from '../types';

export class UnfollowPerson extends Operation<TUnfollowPersonParams, void> {
  public override readonly operationName: TOperationName = 'unfollowPerson';
  protected override readonly mapper = new VoidWorkflowMapper<TUnfollowPersonParams>(
    'st.unfollowPerson',
  );
}
