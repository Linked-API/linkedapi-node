import { Operation, TOperationName } from '../core';
import { ArrayWorkflowMapper } from '../mappers/array-workflow-mapper';
import { TRetrieveSavedPostsParams, TSavedPost } from '../types';

export class RetrieveSavedPosts extends Operation<TRetrieveSavedPostsParams, Array<TSavedPost>> {
  public override readonly operationName: TOperationName = 'retrieveSavedPosts';
  protected override readonly mapper = new ArrayWorkflowMapper<
    TRetrieveSavedPostsParams,
    TSavedPost
  >('st.retrieveSavedPosts');
}
