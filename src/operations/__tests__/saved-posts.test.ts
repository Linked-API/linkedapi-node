import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';

import LinkedApi from '../../index';

let fetchMock: jest.SpiedFunction<typeof fetch>;
let linkedApi: LinkedApi;

beforeEach((): void => {
  fetchMock = jest.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Unexpected request'));
  linkedApi = new LinkedApi({
    linkedApiToken: 'test',
    identificationToken: 'test',
    baseUrl: 'https://api.test',
  });
});

afterEach((): void => {
  jest.restoreAllMocks();
});

function queueWorkflow(completion: unknown): void {
  for (const result of [
    {
      workflowId: 'saved-posts-workflow',
      workflowStatus: 'pending',
    },
    {
      workflowStatus: 'completed',
      completion,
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
}

describe('Saved post contracts', (): void => {
  it.each(['savePost', 'unsavePost'] as const)(
    '%s preserves URL and URN targets and returns void',
    async (name): Promise<void> => {
      const operation = linkedApi[name];

      for (const params of [
        { postUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:1' },
        { postUrn: 'urn:li:activity:1' },
      ]) {
        fetchMock.mockClear();
        queueWorkflow({
          actionType: `st.${name}`,
          success: true,
        });

        const workflow = await operation.execute(params);
        const result = await operation.result(workflow.workflowId);
        const request = fetchMock.mock.calls[0]?.[1];

        expect(operation.operationName).toBe(name);
        expect(linkedApi.operations).toContain(operation);
        expect(JSON.parse(String(request?.body))).toEqual({
          actionType: `st.${name}`,
          ...params,
        });
        expect(result).toEqual({
          data: undefined,
          errors: [],
        });
      }
    },
  );

  it.each(['postNotFound', 'saveControlNotOffered'] as const)(
    'preserves %s as an action outcome',
    async (type): Promise<void> => {
      const error = {
        type,
        message: 'Fixture failure',
      };
      queueWorkflow({
        actionType: 'st.savePost',
        success: false,
        error,
      });

      const workflow = await linkedApi.savePost.execute({ postUrn: 'urn:li:activity:1' });
      const result = await linkedApi.savePost.result(workflow.workflowId);

      expect(result.errors).toEqual([error]);
    },
  );

  it('keeps saved-list order, reduced fields and an empty list', async (): Promise<void> => {
    const saved = [
      {
        url: 'https://example.test/older',
        time: '2026-01-01',
        activityUrn: 'urn:li:activity:1',
        author: null,
        text: null,
      },
      {
        url: 'https://example.test/newer',
        time: '2026-02-01',
        activityUrn: 'urn:li:activity:2',
        author: null,
        text: 'Example post',
      },
    ];

    for (const data of [saved, []]) {
      fetchMock.mockClear();
      queueWorkflow({
        actionType: 'st.retrieveSavedPosts',
        success: true,
        data,
      });

      const workflow = await linkedApi.retrieveSavedPosts.execute({ limit: 20 });
      const result = await linkedApi.retrieveSavedPosts.result(workflow.workflowId);

      expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toEqual({
        actionType: 'st.retrieveSavedPosts',
        limit: 20,
      });
      expect(result.data).toEqual(data);
      expect(result.errors).toEqual([]);
    }
  });
});
