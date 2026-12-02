import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';

import LinkedApi, { PredefinedOperation, TTrackedJob } from '../../index';

const JOB_URL = 'https://www.linkedin.com/jobs/view/4416248954/' as const;
const COMPANY_URL = 'https://www.linkedin.com/company/microsoft' as const;
const WORKFLOW_ID = 'job-tracker-workflow' as const;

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
  expect(request?.[1]?.method).toBe('POST');
  return JSON.parse(String(request?.[1]?.body));
}

describe('Job tracker mutation contracts', (): void => {
  it.each([
    { name: 'saveJob',
actionType: 'st.saveJob',
params: { jobUrl: JOB_URL } },
    { name: 'unsaveJob',
actionType: 'st.unsaveJob',
params: { jobUrl: JOB_URL } },
    {
      name: 'setJobStage',
      actionType: 'st.setJobStage',
      params: { jobUrl: JOB_URL,
stage: 'interview' },
    },
    {
      name: 'setJobStage',
      actionType: 'st.setJobStage',
      params: { jobUrl: JOB_URL,
stage: 'applied',
currentStage: 'saved' },
    },
    { name: 'archiveJob',
actionType: 'st.archiveJob',
params: { jobUrl: JOB_URL } },
    {
      name: 'archiveJob',
      actionType: 'st.archiveJob',
      params: { jobUrl: JOB_URL,
currentStage: 'applied' },
    },
    {
      name: 'unarchiveJob',
      actionType: 'st.unarchiveJob',
      params: { jobUrl: JOB_URL,
stage: 'saved' },
    },
    {
      name: 'deleteTrackedJob',
      actionType: 'st.deleteTrackedJob',
      params: { jobUrl: JOB_URL,
currentStage: 'archived' },
    },
  ] as const)(
    '$name submits the root action with $params',
    async ({ name, actionType, params }): Promise<void> => {
      const operation = linkedApi[name] as PredefinedOperation<typeof params, void>;
      queueWorkflow({ actionType,
success: true });

      expect(linkedApi.operations).toContain(operation);
      expect(operation.operationName).toBe(name);

      const started = await operation.execute(params);
      const result = await operation.result(started.workflowId);

      expect(postedWorkflow()).toEqual({ actionType,
...params });
      expect(result.data).toBeUndefined();
      expect(result.errors).toEqual([]);
    },
  );

  it.each([
    'jobNotTracked',
    'jobNotArchived',
    'jobArchived',
    'stageNotAvailable',
    'stageManagedByLinkedIn',
    'stageNotHonoured',
    'saveControlNotOffered',
    'trackerTooLarge',
  ])('preserves the %s action error', async (type): Promise<void> => {
    const error = { type,
message: 'Fixture error' };
    queueWorkflow({ actionType: 'st.setJobStage',
success: false,
error });

    const started = await linkedApi.setJobStage.execute({ jobUrl: JOB_URL,
stage: 'applied' });
    const result = await linkedApi.setJobStage.result(started.workflowId);

    expect(result.data).toBeUndefined();
    expect(result.errors).toEqual([error]);
  });
});

describe('Tracked jobs contract', (): void => {
  it('reads a stage and keeps an unstamped job unstamped', async (): Promise<void> => {
    const items: Array<TTrackedJob> = [
      {
        jobId: '4416248954',
        urn: 'urn:li:fsd_jobPosting:4416248954',
        jobUrl: JOB_URL,
        title: 'Backend Engineer',
        companyName: 'Example',
        location: 'United States',
        workplaceType: 'remote',
        postedDate: '2026-11-30T00:00:00.000Z',
        markedAppliedDate: '2026-12-01T00:00:00.000Z',
      },
      {
        jobId: '4416248955',
        urn: null,
        jobUrl: 'https://www.linkedin.com/jobs/view/4416248955/',
        title: 'Platform Engineer',
        companyName: null,
        location: null,
        workplaceType: null,
        postedDate: null,
        markedAppliedDate: null,
      },
    ];
    queueWorkflow({ actionType: 'st.retrieveTrackedJobs',
success: true,
data: items });

    const started = await linkedApi.retrieveTrackedJobs.execute({ stage: 'applied',
limit: 25 });
    const result = await linkedApi.retrieveTrackedJobs.result(started.workflowId);

    expect(postedWorkflow()).toEqual({
      actionType: 'st.retrieveTrackedJobs',
      stage: 'applied',
      limit: 25,
    });
    expect(result.data).toEqual(items);
  });
});

describe('Company jobs contract', (): void => {
  it('asks for company jobs as a child action and returns them under data.jobs', async (): Promise<void> => {
    const jobs = [
      {
        jobId: '4416248954',
        urn: null,
        jobUrl: JOB_URL,
        title: 'Backend Engineer',
        companyName: 'GitHub',
        location: 'United States',
        workplaceType: 'remote',
        postedDate: '3d',
        salary: null,
        easyApply: false,
        isPromoted: false,
        isSimilarMatch: false,
      },
    ];
    queueWorkflow({
      actionType: 'st.openCompanyPage',
      success: true,
      data: {
        name: 'Microsoft',
        then: [{ actionType: 'st.retrieveCompanyJobs',
success: true,
data: jobs }],
      },
    });

    const started = await linkedApi.fetchCompany.execute({
      companyUrl: COMPANY_URL,
      retrieveJobs: true,
      jobsRetrievalConfig: { limit: 10,
includeSubsidiaries: true,
datePosted: 'pastWeek' },
    });
    const result = await linkedApi.fetchCompany.result(started.workflowId);

    expect(postedWorkflow()).toEqual({
      actionType: 'st.openCompanyPage',
      companyUrl: COMPANY_URL,
      basicInfo: true,
      then: [
        {
          actionType: 'st.retrieveCompanyJobs',
          limit: 10,
          includeSubsidiaries: true,
          datePosted: 'pastWeek',
        },
      ],
    });
    expect(result.data?.jobs).toEqual(jobs);
  });
});
