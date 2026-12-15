import { BaseMapper, TMappedResponse } from '../mappers/base-mapper.abstract';
import {
  HttpClient,
  LinkedApiError,
  LinkedApiWorkflowTimeoutError,
  TLinkedApiErrorType,
  TWorkflowCancelResponse,
  TWorkflowCompletion,
  TWorkflowInProgressResponse,
  TWorkflowResponse,
  TWorkflowStartedResponse,
} from '../types';

import { pollWorkflowResult } from './poll-results';

export const OPERATION_NAME = {
  customWorkflow: 'customWorkflow',
  sendMessage: 'sendMessage',
  syncConversation: 'syncConversation',
  syncInbox: 'syncInbox',
  syncNetwork: 'syncNetwork',
  manageConversation: 'manageConversation',
  retrieveThreads: 'retrieveThreads',
  checkConnectionStatus: 'checkConnectionStatus',
  sendConnectionRequest: 'sendConnectionRequest',
  withdrawConnectionRequest: 'withdrawConnectionRequest',
  withdrawConnectionRequests: 'withdrawConnectionRequests',
  retrievePendingRequests: 'retrievePendingRequests',
  retrieveInvitations: 'retrieveInvitations',
  retrieveProfileViewers: 'retrieveProfileViewers',
  acceptInvitation: 'acceptInvitation',
  ignoreInvitation: 'ignoreInvitation',
  retrieveConnections: 'retrieveConnections',
  removeConnection: 'removeConnection',
  endorsePersonSkill: 'endorsePersonSkill',
  endorsePersonSkills: 'endorsePersonSkills',
  followPerson: 'followPerson',
  unfollowPerson: 'unfollowPerson',
  followCompany: 'followCompany',
  unfollowCompany: 'unfollowCompany',
  searchCompanies: 'searchCompanies',
  searchPeople: 'searchPeople',
  searchJobs: 'searchJobs',
  searchPosts: 'searchPosts',
  fetchPerson: 'fetchPerson',
  fetchCompany: 'fetchCompany',
  fetchPost: 'fetchPost',
  fetchJob: 'fetchJob',
  retrieveTrackedJobs: 'retrieveTrackedJobs',
  saveJob: 'saveJob',
  unsaveJob: 'unsaveJob',
  setJobStage: 'setJobStage',
  archiveJob: 'archiveJob',
  unarchiveJob: 'unarchiveJob',
  deleteTrackedJob: 'deleteTrackedJob',
  findPersonEmail: 'findPersonEmail',
  findPersonByEmail: 'findPersonByEmail',
  reactToPost: 'reactToPost',
  commentOnPost: 'commentOnPost',
  reactToComment: 'reactToComment',
  replyToComment: 'replyToComment',
  createPost: 'createPost',
  createRepost: 'createRepost',
  retrieveFeed: 'retrieveFeed',
  retrieveSavedPosts: 'retrieveSavedPosts',
  savePost: 'savePost',
  unsavePost: 'unsavePost',
  retrieveSSI: 'retrieveSSI',
  retrievePerformance: 'retrievePerformance',
  updateProfileIntro: 'updateProfileIntro',
  updateProfileAbout: 'updateProfileAbout',
  nvSendMessage: 'nvSendMessage',
  nvSyncConversation: 'nvSyncConversation',
  nvSyncInbox: 'nvSyncInbox',
  nvManageConversation: 'nvManageConversation',
  nvSearchCompanies: 'nvSearchCompanies',
  nvSearchPeople: 'nvSearchPeople',
  nvRetrieveAlerts: 'nvRetrieveAlerts',
  nvRetrieveLists: 'nvRetrieveLists',
  nvDeleteList: 'nvDeleteList',
  nvCreateList: 'nvCreateList',
  nvDeleteSavedSearch: 'nvDeleteSavedSearch',
  nvCreateSavedSearch: 'nvCreateSavedSearch',
  nvRetrieveSavedSearches: 'nvRetrieveSavedSearches',
  nvRenameList: 'nvRenameList',
  nvRemoveAccountFromList: 'nvRemoveAccountFromList',
  nvRemoveLeadFromList: 'nvRemoveLeadFromList',
  nvRetrieveListAccounts: 'nvRetrieveListAccounts',
  nvRetrieveListLeads: 'nvRetrieveListLeads',
  nvUnsaveAccount: 'nvUnsaveAccount',
  nvSaveAccount: 'nvSaveAccount',
  nvUnsaveLead: 'nvUnsaveLead',
  nvSaveLead: 'nvSaveLead',
  nvFetchCompany: 'nvFetchCompany',
  nvFetchPerson: 'nvFetchPerson',
  rcSearchPeople: 'rcSearchPeople',
  rcFetchPerson: 'rcFetchPerson',
  rcRetrieveProjects: 'rcRetrieveProjects',
  rcRetrieveProjectCandidates: 'rcRetrieveProjectCandidates',
  rcSaveToProject: 'rcSaveToProject',
  rcCreateProject: 'rcCreateProject',
  rcRenameProject: 'rcRenameProject',
  rcArchiveProject: 'rcArchiveProject',
  rcSendMessage: 'rcSendMessage',
  rcSyncInbox: 'rcSyncInbox',
} as const;
export type TOperationName = (typeof OPERATION_NAME)[keyof typeof OPERATION_NAME];

export interface WaitForCompletionOptions {
  pollInterval?: number;
  timeout?: number;
}

export abstract class Operation<TParams, TResult> {
  public abstract readonly operationName: TOperationName;
  protected abstract readonly mapper: BaseMapper<TParams, TResult>;

  constructor(private readonly httpClient: HttpClient) {}

  public async execute(params: TParams): Promise<TWorkflowStartedResponse> {
    const request = this.mapper.mapRequest(params);
    const response = await this.httpClient.post<TWorkflowStartedResponse>(`/workflows`, request);
    if (response.error) {
      throw new LinkedApiError(response.error.type as TLinkedApiErrorType, response.error.message);
    }
    if (!response.result) {
      throw LinkedApiError.unknownError();
    }
    return response.result;
  }

  public async result(
    workflowId: string,
    options: WaitForCompletionOptions = {},
  ): Promise<TMappedResponse<TResult>> {
    try {
      return await pollWorkflowResult<TMappedResponse<TResult>>(
        () => this.status(workflowId),
        options,
      );
    } catch (error) {
      if (error instanceof LinkedApiError && error.type === 'workflowTimeout') {
        throw new LinkedApiWorkflowTimeoutError(workflowId, this.operationName);
      }
      throw error;
    }
  }

  public async status(
    workflowId: string,
  ): Promise<TWorkflowInProgressResponse | TMappedResponse<TResult>> {
    const workflowResult = await this.getWorkflowResult(workflowId);
    if (
      workflowResult.workflowStatus === 'running' ||
      workflowResult.workflowStatus === 'pending'
    ) {
      return {
        workflowId,
        workflowStatus: workflowResult.workflowStatus,
        message: workflowResult.message,
        pendingReason: workflowResult.pendingReason ?? null,
      };
    }

    const result = this.getCompletion(workflowResult);
    return this.mapper.mapResponse(result);
  }

  public async cancel(workflowId: string): Promise<boolean> {
    const response = await this.httpClient.delete<TWorkflowCancelResponse>(
      `/workflows/${workflowId}`,
    );
    if (response.error) {
      throw new LinkedApiError(response.error.type as TLinkedApiErrorType, response.error.message);
    }
    if (!response.result) {
      throw LinkedApiError.unknownError();
    }
    return response.result.cancelled;
  }

  private async getWorkflowResult(workflowId: string): Promise<TWorkflowResponse> {
    const response = await this.httpClient.get<TWorkflowResponse>(`/workflows/${workflowId}`);
    if (response.error) {
      throw new LinkedApiError(response.error.type as TLinkedApiErrorType, response.error.message);
    }
    if (!response.result) {
      throw LinkedApiError.unknownError();
    }
    return response.result;
  }

  private getCompletion(response: TWorkflowResponse): TWorkflowCompletion {
    if (!response.completion) {
      const { failure } = response;
      if (failure) {
        throw new LinkedApiError(failure.reason as TLinkedApiErrorType, failure.message);
      }
      throw LinkedApiError.unknownError();
    }
    return response.completion;
  }
}
