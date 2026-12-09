import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';

import LinkedApi, { PredefinedOperation } from '../../index';

const PERSON_URL = 'https://www.linkedin.com/in/person1' as const;
const COMPANY_URL = 'https://www.linkedin.com/company/company1' as const;
const WORKFLOW_ID = 'follow-workflow' as const;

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

const FOLLOW_OPERATIONS = [
  {
    name: 'followPerson',
    actionType: 'st.followPerson',
    params: {
      personUrl: PERSON_URL,
    },
    notFound: 'personNotFound',
  },
  {
    name: 'unfollowPerson',
    actionType: 'st.unfollowPerson',
    params: {
      personUrl: PERSON_URL,
    },
    notFound: 'personNotFound',
  },
  {
    name: 'followCompany',
    actionType: 'st.followCompany',
    params: {
      companyUrl: COMPANY_URL,
    },
    notFound: 'companyNotFound',
  },
  {
    name: 'unfollowCompany',
    actionType: 'st.unfollowCompany',
    params: {
      companyUrl: COMPANY_URL,
    },
    notFound: 'companyNotFound',
  },
] as const;

describe('Follow and unfollow contracts', (): void => {
  it.each(FOLLOW_OPERATIONS)(
    '$name submits $actionType with its URL and returns no data',
    async ({ name, actionType, params }): Promise<void> => {
      const operation = linkedApi[name] as PredefinedOperation<typeof params, void>;
      queueWorkflow({
        actionType,
        success: true,
      });

      expect(linkedApi.operations).toContain(operation);
      expect(operation.operationName).toBe(name);

      const started = await operation.execute(params);
      const result = await operation.result(started.workflowId);

      expect(postedWorkflow()).toEqual({
        actionType,
        ...params,
      });
      expect(result.data).toBeUndefined();
      expect(result.errors).toEqual([]);
    },
  );

  it.each(FOLLOW_OPERATIONS)(
    '$name returns $notFound as an action error',
    async ({ name, actionType, params, notFound }): Promise<void> => {
      const operation = linkedApi[name] as PredefinedOperation<typeof params, void>;
      const error = {
        type: notFound,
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

  it.each(['personNotFollowable', 'selfProfileNotAllowed'])(
    'followPerson returns %s as an action error',
    async (type): Promise<void> => {
      const error = {
        type,
        message: 'Fixture error',
      };
      queueWorkflow({
        actionType: 'st.followPerson',
        success: false,
        error,
      });

      const started = await linkedApi.followPerson.execute({
        personUrl: PERSON_URL,
      });
      const result = await linkedApi.followPerson.result(started.workflowId);

      expect(result.data).toBeUndefined();
      expect(result.errors).toEqual([error]);
    },
  );
});
