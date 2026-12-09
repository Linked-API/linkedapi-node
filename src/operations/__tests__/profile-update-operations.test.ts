import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';

import LinkedApi, { PredefinedOperation, TProfileUpdateResult } from '../../index';

const WORKFLOW_ID = 'profile-update-workflow' as const;

let fetchMock: jest.SpiedFunction<typeof fetch>;
let linkedApi: LinkedApi;

beforeEach((): void => {
  fetchMock = jest
    .spyOn(globalThis, 'fetch')
    .mockRejectedValue(new Error('Unexpected HTTP request'));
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
  fetchMock.mockResolvedValueOnce(
    new Response(
      JSON.stringify({
        success: true,
        result: {
          workflowId: WORKFLOW_ID,
          workflowStatus: 'pending',
        },
      }),
    ),
  );
  fetchMock.mockResolvedValueOnce(
    new Response(
      JSON.stringify({
        success: true,
        result: {
          workflowStatus: 'completed',
          completion,
        },
      }),
    ),
  );
}

function postedWorkflow(): unknown {
  const request = fetchMock.mock.calls[0];
  expect(request?.[0]).toBe('https://api.test/workflows');
  expect(request?.[1]?.method).toBe('POST');
  return JSON.parse(String(request?.[1]?.body));
}

const PROFILE_UPDATE_OPERATIONS = [
  {
    name: 'updateProfileIntro',
    actionType: 'st.updateProfileIntro',
    params: {
      headline: 'Head of Growth at Example Company',
    },
    data: {
      changed: { headline: 'Head of Growth at Example Company' },
      differences: [],
    },
  },
  {
    name: 'updateProfileAbout',
    actionType: 'st.updateProfileAbout',
    params: {
      about: 'I help B2B teams turn LinkedIn conversations into pipeline.',
    },
    data: {
      changed: {},
      differences: [],
    },
  },
] as const;

describe('Own profile update contracts', (): void => {
  it.each(PROFILE_UPDATE_OPERATIONS)(
    '$name submits $actionType with its fields and returns the saved changes',
    async ({ name, actionType, params, data }): Promise<void> => {
      const operation = linkedApi[name] as PredefinedOperation<typeof params, TProfileUpdateResult>;
      queueWorkflow({
        actionType,
        success: true,
        data,
      });

      expect(linkedApi.operations).toContain(operation);
      expect(operation.operationName).toBe(name);

      const started = await operation.execute(params);
      const result = await operation.result(started.workflowId);

      expect(postedWorkflow()).toEqual({
        actionType,
        ...params,
      });
      expect(result.data).toEqual(data);
      expect(result.errors).toEqual([]);
    },
  );

  it.each(PROFILE_UPDATE_OPERATIONS)(
    '$name returns profileUpdateUnconfirmed as an action error',
    async ({ name, actionType, params }): Promise<void> => {
      const operation = linkedApi[name] as PredefinedOperation<typeof params, TProfileUpdateResult>;
      const error = {
        type: 'profileUpdateUnconfirmed',
        message: 'Fixture error',
      };
      queueWorkflow({
        actionType,
        success: false,
        error,
      });

      const started = await operation.execute(params);
      const result = await operation.result(started.workflowId);

      expect(result.data).toBeUndefined();
      expect(result.errors).toEqual([error]);
    },
  );
});
