import { afterEach, describe, expect, it, jest } from '@jest/globals';

import LinkedApi from '../../index';

afterEach((): void => {
  jest.restoreAllMocks();
});

describe('Withdraw connection requests contract', (): void => {
  it('maps optional parameters and returns no data', async (): Promise<void> => {
    const fetchMock = jest
      .spyOn(globalThis, 'fetch')
      .mockRejectedValue(new Error('Unexpected request'));
    const linkedApi = new LinkedApi({
      linkedApiToken: 'test',
      identificationToken: 'test',
      baseUrl: 'https://api.test',
    });

    for (const params of [
      {
        olderThan: '3mo',
        limit: 2,
      },
      {},
    ]) {
      fetchMock.mockClear();

      for (const result of [
        {
          workflowId: 'withdraw-workflow',
          workflowStatus: 'pending',
        },
        {
          workflowStatus: 'completed',
          completion: {
            actionType: 'st.withdrawConnectionRequests',
            success: true,
          },
        },
      ]) {
        fetchMock.mockResolvedValueOnce(
          new Response(
            JSON.stringify({
              success: true,
              result,
            }),
          ),
        );
      }

      const operation = linkedApi.withdrawConnectionRequests;
      const workflow = await operation.execute(params);
      const result = await operation.result(workflow.workflowId);

      expect(linkedApi.operations).toContain(operation);
      expect(operation.operationName).toBe('withdrawConnectionRequests');
      expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toEqual({
        actionType: 'st.withdrawConnectionRequests',
        ...params,
      });
      expect(result).toEqual({
        data: undefined,
        errors: [],
      });
    }
  });
});
