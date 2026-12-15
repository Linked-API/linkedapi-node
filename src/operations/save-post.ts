import { Operation, TOperationName } from '../core';
import { VoidWorkflowMapper } from '../mappers';
import { TSavePostParams } from '../types';

export class SavePost extends Operation<TSavePostParams, void> {
  public override readonly operationName: TOperationName = 'savePost';
  protected override readonly mapper = new VoidWorkflowMapper<TSavePostParams>('st.savePost');
}
