import { Operation, TOperationName } from '../core';
import { SimpleWorkflowMapper } from '../mappers';
import { TProfileUpdateResult, TUpdateProfileIntroParams } from '../types';

export class UpdateProfileIntro extends Operation<TUpdateProfileIntroParams, TProfileUpdateResult> {
  public override readonly operationName: TOperationName = 'updateProfileIntro';
  protected override readonly mapper = new SimpleWorkflowMapper<
    TUpdateProfileIntroParams,
    TProfileUpdateResult
  >({ actionType: 'st.updateProfileIntro' });
}
