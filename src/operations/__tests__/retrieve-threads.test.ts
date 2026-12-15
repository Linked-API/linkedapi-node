import { afterEach, describe, expect, it, jest } from '@jest/globals';

import LinkedApi from '../../index';

afterEach((): void => {
  jest.restoreAllMocks();
});

describe('Retrieve threads contract', (): void => {
  it('maps optional parameters and keeps the inbox order', async (): Promise<void> => {
    const fetchMock = jest
      .spyOn(globalThis, 'fetch')
      .mockRejectedValue(new Error('Unexpected request'));
    const linkedApi = new LinkedApi({
      linkedApiToken: 'test',
      identificationToken: 'test',
      baseUrl: 'https://api.test',
    });
    const threads = [
      {
        threadId: '2-newer',
        name: 'Example Person',
        lastMessageAt: '2026-12-14T09:30:00.000Z',
        hashedUrl: 'https://www.linkedin.com/in/ACoAAExample',
        urn: 'urn:li:member:1',
        headline: 'Product Manager',
        lastMessagePreview: 'Thanks!',
      },
      {
        threadId: '2-older',
        name: 'Other Person',
        lastMessageAt: '2026-12-01T12:00:00.000Z',
        hashedUrl: null,
        urn: null,
        headline: null,
        lastMessagePreview: null,
      },
    ];

    for (const [params, data] of [
      [
        {
          limit: 100,
          newerThan: '2w',
        },
        threads,
      ],
      [{}, []],
    ] as const) {
      fetchMock.mockClear();

      for (const result of [
        {
          workflowId: 'retrieve-threads-workflow',
          workflowStatus: 'pending',
        },
        {
          workflowStatus: 'completed',
          completion: {
            actionType: 'st.retrieveThreads',
            success: true,
            data,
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

      const operation = linkedApi.retrieveThreads;
      const workflow = await operation.execute(params);
      const result = await operation.result(workflow.workflowId);

      expect(linkedApi.operations).toContain(operation);
      expect(operation.operationName).toBe('retrieveThreads');
      expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toEqual({
        actionType: 'st.retrieveThreads',
        ...params,
      });
      expect(result).toEqual({
        data,
        errors: [],
      });
    }
  });
});
