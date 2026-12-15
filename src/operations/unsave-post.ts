import { Operation, TOperationName } from '../core';
import { VoidWorkflowMapper } from '../mappers';
import { TUnsavePostParams } from '../types';

export class UnsavePost extends Operation<TUnsavePostParams, void> {
  public override readonly operationName: TOperationName = 'unsavePost';
  protected override readonly mapper = new VoidWorkflowMapper<TUnsavePostParams>('st.unsavePost');
}
