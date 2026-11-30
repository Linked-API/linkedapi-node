import { Operation, TOperationName } from '../core';
import { SimpleWorkflowMapper } from '../mappers';
import { TFindPersonByEmailParams, TFindPersonByEmailResult } from '../types';

/**
 * Find the LinkedIn profile URL of the person behind an email address. Uses 10 enrichment credits
 * when a profile is found; a lookup that finds nothing is free. Opens no LinkedIn page.
 */
export class FindPersonByEmail extends Operation<
  TFindPersonByEmailParams,
  TFindPersonByEmailResult
> {
  public override readonly operationName: TOperationName = 'findPersonByEmail';
  protected override readonly mapper = new SimpleWorkflowMapper<
    TFindPersonByEmailParams,
    TFindPersonByEmailResult
  >({ actionType: 'st.findPersonByEmail' });
}
