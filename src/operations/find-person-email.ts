import { Operation, TOperationName } from '../core';
import { SimpleWorkflowMapper } from '../mappers';
import { TFindPersonEmailParams, TFindPersonEmailResult } from '../types';

/**
 * Find a person's email address by their LinkedIn URL: from their Contact info, from an
 * email-finding provider, or both. Provider lookups are paid with enrichment credits: 1 credit per
 * lookup in which the provider finds an address. The action opens the person's profile, and
 * sometimes their current company page.
 */
export class FindPersonEmail extends Operation<TFindPersonEmailParams, TFindPersonEmailResult> {
  public override readonly operationName: TOperationName = 'findPersonEmail';
  protected override readonly mapper = new SimpleWorkflowMapper<
    TFindPersonEmailParams,
    TFindPersonEmailResult
  >({ actionType: 'st.findPersonEmail' });
}
