import { TOperationName } from '../core';

/**
 * This error is exposed when a workflow action fails to complete.
 * @see {@link https://linkedapi.io/docs/actions-overview/#result-options}
 * This error signals that the workflow action failed to complete, but the workflow completed as expected.
 * Common types:
 * - personNotFound (sendMessage, syncConversation, checkConnectionStatus, sendConnectionRequest, withdrawConnectionRequest, removeConnection, endorsePersonSkill, endorsePersonSkills, followPerson, unfollowPerson, fetchPerson, findPersonEmail, nvSendMessage, nvSyncConversation, nvFetchPerson, nvSaveLead, nvUnsaveLead, nvRemoveLeadFromList, rcFetchPerson, rcSendMessage)
 * - leadLocked (nvFetchPerson, nvSendMessage, nvSaveLead, nvUnsaveLead, nvRemoveLeadFromList)
 * - selfProfileNotAllowed (fetchPerson, findPersonEmail, followPerson, unfollowPerson, nvFetchPerson)
 * - personNotFollowable (followPerson, unfollowPerson)
 * - personLikelyChangedPublicUrl (fetchPerson, sendMessage)
 * - messagingNotAllowed (sendMessage, nvSendMessage, rcSendMessage)
 * - alreadyPending (sendConnectionRequest)
 * - alreadyConnected (sendConnectionRequest)
 * - emailRequired (sendConnectionRequest)
 * - noteTooLong (sendConnectionRequest)
 * - noteLimitExceeded (sendConnectionRequest)
 * - invitationAlreadyReceived (sendConnectionRequest)
 * - requestNotAllowed (sendConnectionRequest)
 * - notPending (withdrawConnectionRequest))
 * - noPendingRequest (acceptInvitation, ignoreInvitation)
 * - retrievingNotAllowed (retrieveConnections, fetchCompany, nvFetchCompany)
 * - connectionNotFound (removeConnection, endorsePersonSkill, endorsePersonSkills)
 * - skillNotFound (endorsePersonSkill)
 * - endorsementUnavailable (endorsePersonSkill, endorsePersonSkills)
 * - limitExceeded (operations subject to action limits, including endorsePersonSkill, endorsePersonSkills, followPerson, unfollowPerson, followCompany, unfollowCompany, findPersonEmail, rcSearchPeople, rcFetchPerson, rcSaveToProject and rcSendMessage)
 * - searchingNotAllowed (searchCompanies, searchPeople, searchJobs, searchPosts, fetchCompany with retrieveJobs, nvSearchCompanies, nvSearchPeople)
 * - filterNotApplied (searchPeople, searchCompanies, searchPosts, retrieveConnections, fetchCompany, nvSearchPeople, nvSearchCompanies, nvFetchCompany, rcSearchPeople)
 * - searchInterfaceMismatch (searchJobs, fetchCompany with retrieveJobs)
 * - searchTemporarilyUnavailable (nvSearchCompanies, nvSearchPeople, nvFetchCompany)
 * - companyNotFound (fetchCompany, followCompany, unfollowCompany, nvFetchCompany, nvSaveAccount, nvUnsaveAccount, nvRemoveAccountFromList)
 * - listNotFound (nvSaveLead, nvSaveAccount, nvDeleteList, nvRetrieveListLeads, nvRetrieveListAccounts, nvRemoveLeadFromList, nvRemoveAccountFromList, nvRenameList, nvRetrieveAlerts)
 * - listAlreadyExists (nvCreateList, nvRenameList)
 * - listNotDeletable (nvDeleteList)
 * - listNotRenamable (nvRenameList)
 * - savedSearchNotFound (nvDeleteSavedSearch)
 * - savedSearchAlreadyExists, savedSearchLimitReached, savedSearchRenameUnconfirmed, savedSearchQueryMismatch (nvCreateSavedSearch)
 * - postNotFound (fetchPost, reactToPost, commentOnPost, createRepost, savePost, unsavePost)
 * - jobNotFound (fetchJob, saveJob, unsaveJob, setJobStage, archiveJob, unarchiveJob, deleteTrackedJob)
 * - jobNotTracked (setJobStage, archiveJob, deleteTrackedJob)
 * - jobNotArchived (unarchiveJob)
 * - jobArchived (setJobStage)
 * - stageNotAvailable (setJobStage, unarchiveJob)
 * - stageManagedByLinkedIn (setJobStage)
 * - stageNotHonoured (setJobStage, unarchiveJob)
 * - saveControlNotOffered (saveJob, unsaveJob, savePost, unsavePost)
 * - trackerTooLarge (saveJob, unsaveJob, setJobStage, archiveJob, unarchiveJob, deleteTrackedJob)
 * - commentingNotAllowed (commentOnPost)
 * - commentNotFound (openComment, reactToComment, replyToComment)
 * - replyingNotAllowed (replyToComment)
 * - duplicateComment (commentOnPost, replyToComment)
 * - noPostingPermission (createPost, reactToPost, commentOnPost)
 * - textTooLong (createPost)
 * - unsupportedAttachmentType, missingDocumentName, urlNotAccessible, fileTooLarge, unsupportedMimeType, tooManyAttachments, mixingNotAllowed (createPost)
 * - mentionNotResolved (createPost, createRepost)
 * - repostNotAllowed (createRepost)
 * - alreadyReposted (createRepost)
 * - noSalesNavigator (nvSendMessage, nvSyncConversation, nvSyncInbox, nvSearchCompanies, nvSearchPeople, nvFetchCompany, nvFetchPerson, nvManageConversation, nvSaveLead, nvSaveAccount, nvUnsaveLead, nvUnsaveAccount, nvRetrieveLists, nvCreateList, nvDeleteList, nvRetrieveListLeads, nvRetrieveListAccounts, nvRemoveLeadFromList, nvRemoveAccountFromList, nvRenameList, nvRetrieveSavedSearches, nvCreateSavedSearch, nvDeleteSavedSearch)
 * - salesNavigatorOnboardingRequired (nvSearchCompanies, nvSearchPeople)
 * - recruiterSignInRequired, recruiterTwoStepVerificationRequired, recruiterMultipleSessionsDetected (rcSearchPeople, rcFetchPerson, rcRetrieveProjects, rcRetrieveProjectCandidates, rcSaveToProject, rcCreateProject, rcRenameProject, rcArchiveProject, rcSendMessage, rcSyncInbox)
 * - inMailCreditRequired, inMailNotAvailable (rcSendMessage)
 * - projectNotFound (rcRetrieveProjectCandidates, rcSaveToProject, rcRenameProject, rcArchiveProject)
 * - conversationsNotSynced (pollConversations)
 * - threadNotFound (manageConversation, nvManageConversation)
 * - ssiNotAvailable (retrieveSSI)
 * - profileFieldNotSupported (updateProfileIntro)
 * - invalidProfileValue, profileEditConflict, profileEditorNotLoaded, profileEditorUnsupported, profileUpdateUnconfirmed (updateProfileIntro, updateProfileAbout)
 * - unexpectedError (any operation)
 */
export const LINKED_API_ACTION_ERROR = {
  personNotFound: 'personNotFound',
  leadLocked: 'leadLocked',
  selfProfileNotAllowed: 'selfProfileNotAllowed',
  personNotFollowable: 'personNotFollowable',
  personLikelyChangedPublicUrl: 'personLikelyChangedPublicUrl',
  messagingNotAllowed: 'messagingNotAllowed',
  alreadyPending: 'alreadyPending',
  alreadyConnected: 'alreadyConnected',
  emailRequired: 'emailRequired',
  noteTooLong: 'noteTooLong',
  noteLimitExceeded: 'noteLimitExceeded',
  invitationAlreadyReceived: 'invitationAlreadyReceived',
  requestNotAllowed: 'requestNotAllowed',
  notPending: 'notPending',
  noPendingRequest: 'noPendingRequest',
  retrievingNotAllowed: 'retrievingNotAllowed',
  connectionNotFound: 'connectionNotFound',
  skillNotFound: 'skillNotFound',
  endorsementUnavailable: 'endorsementUnavailable',
  limitExceeded: 'limitExceeded',
  searchingNotAllowed: 'searchingNotAllowed',
  searchInterfaceMismatch: 'searchInterfaceMismatch',
  searchTemporarilyUnavailable: 'searchTemporarilyUnavailable',
  filterNotApplied: 'filterNotApplied',
  companyNotFound: 'companyNotFound',
  listNotFound: 'listNotFound',
  listAlreadyExists: 'listAlreadyExists',
  listNotDeletable: 'listNotDeletable',
  listNotRenamable: 'listNotRenamable',
  savedSearchNotFound: 'savedSearchNotFound',
  savedSearchAlreadyExists: 'savedSearchAlreadyExists',
  savedSearchLimitReached: 'savedSearchLimitReached',
  savedSearchRenameUnconfirmed: 'savedSearchRenameUnconfirmed',
  savedSearchQueryMismatch: 'savedSearchQueryMismatch',
  postNotFound: 'postNotFound',
  jobNotFound: 'jobNotFound',
  jobNotTracked: 'jobNotTracked',
  jobNotArchived: 'jobNotArchived',
  jobArchived: 'jobArchived',
  stageNotAvailable: 'stageNotAvailable',
  stageManagedByLinkedIn: 'stageManagedByLinkedIn',
  stageNotHonoured: 'stageNotHonoured',
  saveControlNotOffered: 'saveControlNotOffered',
  trackerTooLarge: 'trackerTooLarge',
  commentingNotAllowed: 'commentingNotAllowed',
  commentNotFound: 'commentNotFound',
  replyingNotAllowed: 'replyingNotAllowed',
  duplicateComment: 'duplicateComment',
  noPostingPermission: 'noPostingPermission',
  textTooLong: 'textTooLong',
  unsupportedAttachmentType: 'unsupportedAttachmentType',
  missingDocumentName: 'missingDocumentName',
  urlNotAccessible: 'urlNotAccessible',
  fileTooLarge: 'fileTooLarge',
  unsupportedMimeType: 'unsupportedMimeType',
  tooManyAttachments: 'tooManyAttachments',
  mixingNotAllowed: 'mixingNotAllowed',
  mentionNotResolved: 'mentionNotResolved',
  repostNotAllowed: 'repostNotAllowed',
  alreadyReposted: 'alreadyReposted',
  noSalesNavigator: 'noSalesNavigator',
  salesNavigatorOnboardingRequired: 'salesNavigatorOnboardingRequired',
  recruiterSignInRequired: 'recruiterSignInRequired',
  recruiterTwoStepVerificationRequired: 'recruiterTwoStepVerificationRequired',
  recruiterMultipleSessionsDetected: 'recruiterMultipleSessionsDetected',
  inMailCreditRequired: 'inMailCreditRequired',
  inMailNotAvailable: 'inMailNotAvailable',
  projectNotFound: 'projectNotFound',
  conversationsNotSynced: 'conversationsNotSynced',
  threadNotFound: 'threadNotFound',
  ssiNotAvailable: 'ssiNotAvailable',
  profileFieldNotSupported: 'profileFieldNotSupported',
  invalidProfileValue: 'invalidProfileValue',
  profileEditConflict: 'profileEditConflict',
  profileEditorNotLoaded: 'profileEditorNotLoaded',
  profileEditorUnsupported: 'profileEditorUnsupported',
  profileUpdateUnconfirmed: 'profileUpdateUnconfirmed',
  unexpectedError: 'unexpectedError',
} as const;
export type TLinkedApiActionErrorType =
  (typeof LINKED_API_ACTION_ERROR)[keyof typeof LINKED_API_ACTION_ERROR];

export interface TLinkedApiActionError {
  type: TLinkedApiActionErrorType;
  message: string;
}

/**
 * This error is thrown when a request fails.
 * plusPlanRequired applies to every nv.* and rc.* action, including custom workflows.
 * signalLimitReached, signalNotFound and signalStopped come from the signal methods (createSignal, getSignal, pauseSignal, resumeSignal, deleteSignal).
 * insufficientEnrichmentCredits comes from findPersonEmail with a paid source and from findPersonByEmail (and custom workflows containing them) when the enrichment credit balance cannot pay for one lookup.
 * @see {@link https://linkedapi.io/docs/making-requests/#common-errors}
 */
export const LINKED_API_ERROR = {
  linkedApiTokenRequired: 'linkedApiTokenRequired',
  invalidLinkedApiToken: 'invalidLinkedApiToken',
  identificationTokenRequired: 'identificationTokenRequired',
  invalidIdentificationToken: 'invalidIdentificationToken',
  subscriptionRequired: 'subscriptionRequired',
  trialLimitReached: 'trialLimitReached',
  invalidRequestPayload: 'invalidRequestPayload',
  invalidWorkflow: 'invalidWorkflow',
  plusPlanRequired: 'plusPlanRequired',
  linkedinAccountSignedOut: 'linkedinAccountSignedOut',
  languageNotSupported: 'languageNotSupported',
  workflowTimeout: 'workflowTimeout',
  outsideWorkingHours: 'outsideWorkingHours',
  workingHoursWaitExpired: 'workingHoursWaitExpired',
  cancelledByUser: 'cancelledByUser',
  unexpectedError: 'unexpectedError',
  httpError: 'httpError',
  tooManyRequests: 'tooManyRequests',
  accountNotFound: 'accountNotFound',
  accountIdRequired: 'accountIdRequired',
  sessionNotFound: 'sessionNotFound',
  noAvailableSeats: 'noAvailableSeats',
  dailyConnectionAttemptsExceeded: 'dailyConnectionAttemptsExceeded',
  signalLimitReached: 'signalLimitReached',
  signalNotFound: 'signalNotFound',
  signalStopped: 'signalStopped',
  insufficientEnrichmentCredits: 'insufficientEnrichmentCredits',
} as const;
export type TLinkedApiErrorType = (typeof LINKED_API_ERROR)[keyof typeof LINKED_API_ERROR];
export class LinkedApiError extends Error {
  public type: TLinkedApiErrorType;
  public override message: string;
  public details?: unknown;

  constructor(type: TLinkedApiErrorType, message: string, details?: unknown) {
    super(message);
    this.type = type;
    this.message = message;
    this.details = details;
  }

  public static unknownError(
    message: string = 'Unknown error. Please contact support.',
  ): LinkedApiError {
    return new LinkedApiError('unknownError' as TLinkedApiErrorType, message);
  }
}

/**
 * This error is thrown when a workflow times out.
 * Contains workflowId and operationName to continue checking the workflow.
 */
export class LinkedApiWorkflowTimeoutError extends LinkedApiError {
  public readonly workflowId: string;
  public readonly operationName: TOperationName;

  constructor(workflowId: string, operationName: TOperationName) {
    super(
      'workflowTimeout',
      `Workflow ${workflowId} timed out. Call ${operationName}.result() again to continue checking the workflow.`,
      {
        workflowId,
        operationName,
      },
    );
    this.workflowId = workflowId;
    this.operationName = operationName;
  }
}
