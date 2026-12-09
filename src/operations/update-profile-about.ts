import { Operation, TOperationName } from '../core';
import { SimpleWorkflowMapper } from '../mappers';
import { TProfileUpdateResult, TUpdateProfileAboutParams } from '../types';

export class UpdateProfileAbout extends Operation<TUpdateProfileAboutParams, TProfileUpdateResult> {
  public override readonly operationName: TOperationName = 'updateProfileAbout';
  protected override readonly mapper = new SimpleWorkflowMapper<
    TUpdateProfileAboutParams,
    TProfileUpdateResult
  >({ actionType: 'st.updateProfileAbout' });
}
