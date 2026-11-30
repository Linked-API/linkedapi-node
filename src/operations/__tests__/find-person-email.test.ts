import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';

import LinkedApi from '../../index';
import { LinkedApiError } from '../../types';

const PERSON_URL = 'https://www.linkedin.com/in/example-person' as const;
const EMAIL = 'person@example.com' as const;
const WORKFLOW_ID = 'email-workflow' as const;

let fetchMock: jest.SpiedFunction<typeof fetch>;
let linkedApi: LinkedApi;

beforeEach((): void => {
  fetchMock = jest
    .spyOn(globalThis, 'fetch')
    .mockRejectedValue(new Error('Unexpected HTTP request'));
  linkedApi = new LinkedApi({
    linkedApiToken: 'test-linked-api-token',
    identificationToken: 'test-identification-token',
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
        result: { workflowId: WORKFLOW_ID,
workflowStatus: 'pending' },
      }),
    ),
  );
  fetchMock.mockResolvedValueOnce(
    new Response(
      JSON.stringify({
        success: true,
        result: { workflowStatus: 'completed',
completion },
      }),
    ),
  );
}

function postedWorkflow(): unknown {
  const request = fetchMock.mock.calls[0];
  expect(request?.[0]).toBe('https://api.test/workflows');
  return JSON.parse(String(request?.[1]?.body));
}

describe('findPersonEmail', (): void => {
  it('starts a root st.findPersonEmail and returns its emails and provider status', async (): Promise<void> => {
    const data = {
      emails: [
        { address: 'jane@gmail.com',
source: 'contactInfo',
type: 'personal' },
        { address: 'jane.doe@acme.com',
source: 'provider',
type: 'work',
status: 'valid' },
      ],
      providerStatus: 'found',
    };
    queueWorkflow({ actionType: 'st.findPersonEmail',
success: true,
data });

    const started = await linkedApi.findPersonEmail.execute({
      personUrl: PERSON_URL,
      source: 'contactInfoThenProvider',
      requireWorkEmail: true,
    });
    const result = await linkedApi.findPersonEmail.result(started.workflowId);

    expect(postedWorkflow()).toEqual({
      actionType: 'st.findPersonEmail',
      personUrl: PERSON_URL,
      source: 'contactInfoThenProvider',
      requireWorkEmail: true,
    });
    expect(result.data).toEqual(data);
    expect(result.errors).toEqual([]);
  });

  it('leaves source to Core when it is not given', async (): Promise<void> => {
    queueWorkflow({
      actionType: 'st.findPersonEmail',
      success: true,
      data: { emails: [],
providerStatus: 'notRequested' },
    });

    await linkedApi.findPersonEmail.execute({ personUrl: PERSON_URL });

    expect(postedWorkflow()).toEqual({ actionType: 'st.findPersonEmail',
personUrl: PERSON_URL });
  });

  it('returns the action error when the profile cannot be opened', async (): Promise<void> => {
    const error = {
      type: 'personNotFound',
      message: 'The provided URL is not an existing LinkedIn person.',
    };
    queueWorkflow({ actionType: 'st.findPersonEmail',
success: false,
error });

    const started = await linkedApi.findPersonEmail.execute({ personUrl: PERSON_URL });
    const result = await linkedApi.findPersonEmail.result(started.workflowId);

    expect(result.data).toBeUndefined();
    expect(result.errors).toEqual([error]);
  });

  it('throws insufficientEnrichmentCredits when the workflow is refused', async (): Promise<void> => {
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: false,
          error: {
            type: 'insufficientEnrichmentCredits',
            message: 'Insufficient enrichment credits',
          },
        }),
        { status: 400 },
      ),
    );

    const started = linkedApi.findPersonEmail.execute({
      personUrl: PERSON_URL,
      source: 'provider',
    });

    await expect(started).rejects.toBeInstanceOf(LinkedApiError);
    await expect(started).rejects.toMatchObject({ type: 'insufficientEnrichmentCredits' });
  });
});

describe('findPersonByEmail', (): void => {
  it('starts a root st.findPersonByEmail and returns the profile URL', async (): Promise<void> => {
    const data = { personUrl: 'https://www.linkedin.com/in/jane-doe',
providerStatus: 'found' };
    queueWorkflow({ actionType: 'st.findPersonByEmail',
success: true,
data });

    const started = await linkedApi.findPersonByEmail.execute({ email: EMAIL });
    const result = await linkedApi.findPersonByEmail.result(started.workflowId);

    expect(postedWorkflow()).toEqual({ actionType: 'st.findPersonByEmail',
email: EMAIL });
    expect(result.data).toEqual(data);
    expect(result.errors).toEqual([]);
  });

  it('returns a null personUrl when nothing is found', async (): Promise<void> => {
    const data = { personUrl: null,
providerStatus: 'notFound' };
    queueWorkflow({ actionType: 'st.findPersonByEmail',
success: true,
data });

    const started = await linkedApi.findPersonByEmail.execute({ email: EMAIL });
    const result = await linkedApi.findPersonByEmail.result(started.workflowId);

    expect(result.data).toEqual(data);
  });
});
