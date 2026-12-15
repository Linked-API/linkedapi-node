import { Operation, TOperationName } from '../core';
import { VoidWorkflowMapper } from '../mappers';
import { TWithdrawConnectionRequestsParams } from '../types';

export class WithdrawConnectionRequests extends Operation<TWithdrawConnectionRequestsParams, void> {
  public override readonly operationName: TOperationName = 'withdrawConnectionRequests';
  protected override readonly mapper = new VoidWorkflowMapper<TWithdrawConnectionRequestsParams>(
    'st.withdrawConnectionRequests',
  );
}
