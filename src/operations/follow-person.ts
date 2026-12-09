import { Operation, TOperationName } from '../core';
import { VoidWorkflowMapper } from '../mappers';
import { TFollowPersonParams } from '../types';

export class FollowPerson extends Operation<TFollowPersonParams, void> {
  public override readonly operationName: TOperationName = 'followPerson';
  protected override readonly mapper = new VoidWorkflowMapper<TFollowPersonParams>(
    'st.followPerson',
  );
}
