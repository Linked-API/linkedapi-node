import { Operation } from './core';
import { buildLinkedApiHttpClient } from './core/linked-api-http-client';
import type { TMappedResponse } from './mappers/base-mapper.abstract';
import {
  AcceptInvitation,
  ArchiveJob,
  CheckConnectionStatus,
  CommentOnPost,
  CreatePost,
  CreateRepost,
  CustomWorkflow,
  DeleteTrackedJob,
  EndorsePersonSkill,
  EndorsePersonSkills,
  FetchCompany,
  FetchJob,
  FetchPerson,
  FetchPost,
  FindPersonByEmail,
  FindPersonEmail,
  FollowCompany,
  FollowPerson,
  IgnoreInvitation,
  ManageConversation,
  NvCreateList,
  NvCreateSavedSearch,
  NvDeleteList,
  NvDeleteSavedSearch,
  NvFetchCompany,
  NvFetchPerson,
  NvManageConversation,
  NvRemoveAccountFromList,
  NvRemoveLeadFromList,
  NvRenameList,
  NvRetrieveAlerts,
  NvRetrieveListAccounts,
  NvRetrieveListLeads,
  NvRetrieveLists,
  NvRetrieveSavedSearches,
  NvSaveAccount,
  NvSaveLead,
  NvSearchCompanies,
  NvSearchPeople,
  NvSendMessage,
  NvSyncConversation,
  NvSyncInbox,
  NvUnsaveAccount,
  NvUnsaveLead,
  RcArchiveProject,
  RcCreateProject,
  RcFetchPerson,
  RcRenameProject,
  RcRetrieveProjectCandidates,
  RcRetrieveProjects,
  RcSaveToProject,
  RcSearchPeople,
  RcSendMessage,
  RcSyncInbox,
  ReactToComment,
  ReactToPost,
  RemoveConnection,
  ReplyToComment,
  RetrieveConnections,
  RetrieveFeed,
  RetrieveInvitations,
  RetrievePendingRequests,
  RetrievePerformance,
  RetrieveProfileViewers,
  RetrieveSavedPosts,
  RetrieveSSI,
  RetrieveThreads,
  RetrieveTrackedJobs,
  SaveJob,
  SavePost,
  SearchCompanies,
  SearchJobs,
  SearchPeople,
  SearchPosts,
  SendConnectionRequest,
  SendMessage,
  SetJobStage,
  SyncConversation,
  SyncInbox,
  SyncNetwork,
  UnarchiveJob,
  UnfollowCompany,
  UnfollowPerson,
  UnsaveJob,
  UnsavePost,
  UpdateProfileAbout,
  UpdateProfileIntro,
  WithdrawConnectionRequest,
  WithdrawConnectionRequests,
} from './operations';
import {
  HttpClient,
  LinkedApiError,
  TAccountInfo,
  TApiUsageAction,
  TApiUsageParams,
  TConversationPollRequest,
  TConversationPollResult,
  TCreateSignalParams,
  TDeleteSignalResult,
  TGetSignalsParams,
  TGetSignalsResult,
  TInboxPersonPollRequest,
  TInboxPersonPollResult,
  TInboxPollRequest,
  TInboxPollResult,
  TLinkedApiActionErrorType,
  TLinkedApiErrorType,
  TNetworkPollRequest,
  TNetworkPollResult,
  TSignal,
  TSignalIdParams,
  TSignalPollRequest,
  TSignalPollResult,
} from './types';
import type { TLinkedApiConfig } from './types/config';
import type { TLinkedApiResponse } from './types/responses';
import type { TWorkflowDefinition, TWorkflowResponse } from './types/workflows';

/**
 * LinkedApi - Official TypeScript SDK for Linked API
 *
 * The Linked API enables LinkedIn automation and account control.
 *
 * @see {@link https://linkedapi.io Homepage}
 * @see {@link https://linkedapi.io/docs/ Linked API Documentation}
 *
 * @example
 * ```typescript
 * import LinkedApi from "linkedapi-node";
 *
 * // Initialize with Linked API tokens for LinkedIn automation
 * const linkedapi = new LinkedApi({
 *   linkedApiToken: "your-linked-api-token",
 *   identificationToken: "your-identification-token"
 * });
 *
 * // Use Linked API features with full type safety
 * const personWorkflow = await linkedapi.fetchPerson({
 *   personUrl: "https://www.linkedin.com/in/john-doe",
 *   retrieveExperience: true,
 *   retrievePosts: true,
 *   postsRetrievalConfig: { limit: 10 }
 * });
 * const personResult = await personWorkflow.result();
 * ```
 */
class LinkedApi {
  private readonly httpClient: HttpClient;

  /**
   * Initialize LinkedApi client with your API tokens.
   *
   * @param config - Configuration object containing API tokens and optional settings
   * @returns LinkedApi instance with access to LinkedIn automation features
   */
  public constructor(config: TLinkedApiConfig | HttpClient) {
    if (config instanceof HttpClient) {
      this.httpClient = config;
    } else {
      this.httpClient = buildLinkedApiHttpClient(config, config.client ?? 'node', config.baseUrl);
    }

    this.customWorkflow = new CustomWorkflow(this.httpClient);
    this.sendMessage = new SendMessage(this.httpClient);
    this.syncConversation = new SyncConversation(this.httpClient);
    this.syncInbox = new SyncInbox(this.httpClient);
    this.syncNetwork = new SyncNetwork(this.httpClient);
    this.manageConversation = new ManageConversation(this.httpClient);
    this.retrieveThreads = new RetrieveThreads(this.httpClient);
    this.checkConnectionStatus = new CheckConnectionStatus(this.httpClient);
    this.sendConnectionRequest = new SendConnectionRequest(this.httpClient);
    this.withdrawConnectionRequest = new WithdrawConnectionRequest(this.httpClient);
    this.withdrawConnectionRequests = new WithdrawConnectionRequests(this.httpClient);
    this.retrievePendingRequests = new RetrievePendingRequests(this.httpClient);
    this.retrieveInvitations = new RetrieveInvitations(this.httpClient);
    this.retrieveProfileViewers = new RetrieveProfileViewers(this.httpClient);
    this.acceptInvitation = new AcceptInvitation(this.httpClient);
    this.ignoreInvitation = new IgnoreInvitation(this.httpClient);
    this.retrieveConnections = new RetrieveConnections(this.httpClient);
    this.removeConnection = new RemoveConnection(this.httpClient);
    this.endorsePersonSkill = new EndorsePersonSkill(this.httpClient);
    this.endorsePersonSkills = new EndorsePersonSkills(this.httpClient);
    this.followPerson = new FollowPerson(this.httpClient);
    this.unfollowPerson = new UnfollowPerson(this.httpClient);
    this.followCompany = new FollowCompany(this.httpClient);
    this.unfollowCompany = new UnfollowCompany(this.httpClient);
    this.searchCompanies = new SearchCompanies(this.httpClient);
    this.searchPeople = new SearchPeople(this.httpClient);
    this.searchJobs = new SearchJobs(this.httpClient);
    this.searchPosts = new SearchPosts(this.httpClient);
    this.fetchCompany = new FetchCompany(this.httpClient);
    this.fetchPerson = new FetchPerson(this.httpClient);
    this.findPersonEmail = new FindPersonEmail(this.httpClient);
    this.findPersonByEmail = new FindPersonByEmail(this.httpClient);
    this.fetchPost = new FetchPost(this.httpClient);
    this.fetchJob = new FetchJob(this.httpClient);
    this.retrieveTrackedJobs = new RetrieveTrackedJobs(this.httpClient);
    this.saveJob = new SaveJob(this.httpClient);
    this.unsaveJob = new UnsaveJob(this.httpClient);
    this.setJobStage = new SetJobStage(this.httpClient);
    this.archiveJob = new ArchiveJob(this.httpClient);
    this.unarchiveJob = new UnarchiveJob(this.httpClient);
    this.deleteTrackedJob = new DeleteTrackedJob(this.httpClient);
    this.reactToPost = new ReactToPost(this.httpClient);
    this.commentOnPost = new CommentOnPost(this.httpClient);
    this.reactToComment = new ReactToComment(this.httpClient);
    this.replyToComment = new ReplyToComment(this.httpClient);
    this.createPost = new CreatePost(this.httpClient);
    this.createRepost = new CreateRepost(this.httpClient);
    this.retrieveFeed = new RetrieveFeed(this.httpClient);
    this.retrieveSavedPosts = new RetrieveSavedPosts(this.httpClient);
    this.savePost = new SavePost(this.httpClient);
    this.unsavePost = new UnsavePost(this.httpClient);
    this.retrieveSSI = new RetrieveSSI(this.httpClient);
    this.retrievePerformance = new RetrievePerformance(this.httpClient);
    this.updateProfileIntro = new UpdateProfileIntro(this.httpClient);
    this.updateProfileAbout = new UpdateProfileAbout(this.httpClient);
    this.nvSendMessage = new NvSendMessage(this.httpClient);
    this.nvSyncConversation = new NvSyncConversation(this.httpClient);
    this.nvSyncInbox = new NvSyncInbox(this.httpClient);
    this.nvManageConversation = new NvManageConversation(this.httpClient);
    this.nvSearchCompanies = new NvSearchCompanies(this.httpClient);
    this.nvSearchPeople = new NvSearchPeople(this.httpClient);
    this.nvFetchCompany = new NvFetchCompany(this.httpClient);
    this.nvFetchPerson = new NvFetchPerson(this.httpClient);
    this.nvRetrieveAlerts = new NvRetrieveAlerts(this.httpClient);
    this.nvRetrieveLists = new NvRetrieveLists(this.httpClient);
    this.nvDeleteList = new NvDeleteList(this.httpClient);
    this.nvCreateList = new NvCreateList(this.httpClient);
    this.nvDeleteSavedSearch = new NvDeleteSavedSearch(this.httpClient);
    this.nvCreateSavedSearch = new NvCreateSavedSearch(this.httpClient);
    this.nvRetrieveSavedSearches = new NvRetrieveSavedSearches(this.httpClient);
    this.nvRenameList = new NvRenameList(this.httpClient);
    this.nvRemoveAccountFromList = new NvRemoveAccountFromList(this.httpClient);
    this.nvRemoveLeadFromList = new NvRemoveLeadFromList(this.httpClient);
    this.nvRetrieveListAccounts = new NvRetrieveListAccounts(this.httpClient);
    this.nvRetrieveListLeads = new NvRetrieveListLeads(this.httpClient);
    this.nvUnsaveAccount = new NvUnsaveAccount(this.httpClient);
    this.nvSaveAccount = new NvSaveAccount(this.httpClient);
    this.nvUnsaveLead = new NvUnsaveLead(this.httpClient);
    this.nvSaveLead = new NvSaveLead(this.httpClient);
    this.rcSearchPeople = new RcSearchPeople(this.httpClient);
    this.rcFetchPerson = new RcFetchPerson(this.httpClient);
    this.rcRetrieveProjects = new RcRetrieveProjects(this.httpClient);
    this.rcRetrieveProjectCandidates = new RcRetrieveProjectCandidates(this.httpClient);
    this.rcSaveToProject = new RcSaveToProject(this.httpClient);
    this.rcCreateProject = new RcCreateProject(this.httpClient);
    this.rcRenameProject = new RcRenameProject(this.httpClient);
    this.rcArchiveProject = new RcArchiveProject(this.httpClient);
    this.rcSendMessage = new RcSendMessage(this.httpClient);
    this.rcSyncInbox = new RcSyncInbox(this.httpClient);

    this.operations = [
      this.customWorkflow,
      this.sendMessage,
      this.syncConversation,
      this.syncInbox,
      this.syncNetwork,
      this.manageConversation,
      this.retrieveThreads,
      this.checkConnectionStatus,
      this.sendConnectionRequest,
      this.withdrawConnectionRequest,
      this.withdrawConnectionRequests,
      this.retrievePendingRequests,
      this.retrieveInvitations,
      this.retrieveProfileViewers,
      this.acceptInvitation,
      this.ignoreInvitation,
      this.retrieveConnections,
      this.removeConnection,
      this.endorsePersonSkill,
      this.endorsePersonSkills,
      this.followPerson,
      this.unfollowPerson,
      this.followCompany,
      this.unfollowCompany,
      this.searchCompanies,
      this.searchPeople,
      this.searchJobs,
      this.searchPosts,
      this.fetchCompany,
      this.fetchPerson,
      this.findPersonEmail,
      this.findPersonByEmail,
      this.fetchPost,
      this.fetchJob,
      this.retrieveTrackedJobs,
      this.saveJob,
      this.unsaveJob,
      this.setJobStage,
      this.archiveJob,
      this.unarchiveJob,
      this.deleteTrackedJob,
      this.reactToPost,
      this.commentOnPost,
      this.reactToComment,
      this.replyToComment,
      this.createPost,
      this.createRepost,
      this.retrieveFeed,
      this.retrieveSavedPosts,
      this.savePost,
      this.unsavePost,
      this.retrieveSSI,
      this.retrievePerformance,
      this.updateProfileIntro,
      this.updateProfileAbout,
      this.nvSendMessage,
      this.nvSyncConversation,
      this.nvSyncInbox,
      this.nvManageConversation,
      this.nvSearchCompanies,
      this.nvSearchPeople,
      this.nvFetchCompany,
      this.nvFetchPerson,
      this.nvRetrieveAlerts,
      this.nvRetrieveLists,
      this.nvDeleteList,
      this.nvCreateList,
      this.nvDeleteSavedSearch,
      this.nvCreateSavedSearch,
      this.nvRetrieveSavedSearches,
      this.nvRenameList,
      this.nvRemoveAccountFromList,
      this.nvRemoveLeadFromList,
      this.nvRetrieveListAccounts,
      this.nvRetrieveListLeads,
      this.nvUnsaveAccount,
      this.nvSaveAccount,
      this.nvUnsaveLead,
      this.nvSaveLead,
      this.rcSearchPeople,
      this.rcFetchPerson,
      this.rcRetrieveProjects,
      this.rcRetrieveProjectCandidates,
      this.rcSaveToProject,
      this.rcCreateProject,
      this.rcRenameProject,
      this.rcArchiveProject,
      this.rcSendMessage,
      this.rcSyncInbox,
    ];
  }

  public operations: Operation<unknown, unknown>[];

  /**
   * Execute a custom workflow with raw workflow definition.
   *
   * This method allows you to execute any custom workflow by providing a raw workflow definition.
   * Use this for advanced use cases when you need to create custom action sequences.
   *
   * @param params - The workflow definition containing action types and parameters
   * @returns Promise resolving to a WorkflowCompletion for managing the workflow execution
   *
   * @see {@link https://linkedapi.io/docs/ Linked API Documentation}
   * @see {@link https://linkedapi.io/docs/executing-workflows/ Executing Workflows Documentation}
   * @see {@link https://linkedapi.io/docs/building-workflows/ Building Workflows Documentation}
   * @see {@link https://linkedapi.io/docs/actions-overview/ Actions Overview Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.customWorkflow.execute({
   *   actionType: "st.searchCompanies",
   *   term: "Tech Inc",
   *   filter: {
   *     sizes: ["51-200", "2001-500"],
   *     locations: ["San Francisco", "New York"],
   *     industries: ["Software Development", "Robotics Engineering"],
   *     annualRevenue: {
   *       min: "0",
   *       max: "2.5"
   *     }
   *   },
   *   then: {
   *     actionType: "st.doForCompanies",
   *     then: {
   *       actionType: "st.openCompanyPage",
   *       basicInfo: true
   *     }
   *   }
   * });
   *
   * const result = await linkedapi.customWorkflow.result(workflow.workflowId);
   * ```
   */
  public customWorkflow: CustomWorkflow;

  /**
   * Send a message to a LinkedIn user via standard LinkedIn messaging.
   *
   * This method sends a direct message to a person on LinkedIn. The recipient must be a connection
   * or allow messages from anyone. This uses the standard LinkedIn messaging interface.
   *
   * @param params - Parameters including the person's URL and message text
   * @returns Promise resolving to the message sending action
   *
   * @see {@link https://linkedapi.io/docs/sending-message/ Sending Messages Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-send-message/ st.sendMessage Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.sendMessage.execute({
   *   personUrl: "https://www.linkedin.com/in/john-doe",
   *   text: "Hi John! I saw your recent post about AI and would love to discuss further."
   * });
   *
   * await linkedapi.sendMessage.result(workflow.workflowId);
   * console.log("Message sent successfully");
   * ```
   */
  public sendMessage: SendMessage;

  /**
   * Load the message history with a person for standard LinkedIn messaging.
   *
   * This method reads the whole conversation with a person, whatever its age, so you can read it together
   * with the messages the inbox captures through {@link pollInbox} with `personUrl`. Run it once per
   * person – not to check for new messages: those arrive through the inbox enabled by {@link syncInbox}.
   *
   * `days` (1-90, 30 by default) is the syncing period, not the depth of history: it sets how many days
   * new messages keep being added to the loaded history, until the returned `syncUntil`. Running the action
   * again keeps the accumulated history and never shortens the period. Running it again within 24 hours of a
   * completed reading responds quickly and may finish the check during the next periodic syncs.
   *
   * @param params - Parameters including the person's URL and, optionally, how many days to sync for
   * @returns Promise resolving to the sync action with the `syncUntil` deadline
   *
   * @see {@link https://linkedapi.io/docs/working-with-conversations/ Loading Conversation History Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-sync-conversation/ st.syncConversation Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.syncConversation.execute({
   *   personUrl: "https://www.linkedin.com/in/john-doe",
   *   days: 14
   * });
   *
   * const { syncUntil } = await linkedapi.syncConversation.result(workflow.workflowId);
   * console.log(`Conversation synced, updates continue until ${syncUntil}`);
   * ```
   */
  public syncConversation: SyncConversation;

  /**
   * Enable whole-inbox monitoring for standard LinkedIn messaging.
   *
   * This method enables monitoring of your entire standard LinkedIn inbox, preparing it for future
   * message polling with {@link pollInbox}. Unlike {@link syncConversation}, it is not scoped to a single
   * person: once enabled, all conversations in the inbox are monitored. This action takes no parameters
   * and returns no data.
   *
   * @param params - No parameters are required
   * @returns Promise resolving to the sync action
   *
   * @see {@link https://linkedapi.io/docs/working-with-conversations/ Working with Conversations Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.syncInbox.execute({});
   *
   * await linkedapi.syncInbox.result(workflow.workflowId);
   * console.log("Inbox monitoring enabled and ready for polling");
   * ```
   */
  public syncInbox: SyncInbox;

  /**
   * Enable whole-network monitoring for standard LinkedIn.
   *
   * This method enables background monitoring of your LinkedIn network, preparing it for future
   * polling with {@link pollNetwork}. Once enabled, connection activity across your network is
   * monitored: accepted connections, newly added connections, and received connection requests.
   * This action takes no parameters and returns no data.
   *
   * @param params - No parameters are required
   * @returns Promise resolving to the sync action
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.syncNetwork.execute({});
   *
   * await linkedapi.syncNetwork.result(workflow.workflowId);
   * console.log("Network monitoring enabled and ready for polling");
   * ```
   */
  public syncNetwork: SyncNetwork;

  /**
   * Manage a standard LinkedIn conversation thread.
   *
   * This method applies a management operation to a conversation thread identified by its `threadId`
   * (as returned by {@link pollInbox} or {@link pollConversations}, or read from an open conversation URL).
   * Supported operations are `archive`, `unarchive`, `star`, `unstar`, `mute`, and `unmute`. This action
   * returns no data and can fail with a `threadNotFound` error if the thread does not exist.
   *
   * @param params - Parameters including the thread id and the operation to apply
   * @returns Promise resolving to the management action
   *
   * @see {@link https://linkedapi.io/docs/working-with-conversations/ Working with Conversations Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.manageConversation.execute({
   *   threadId: "2-Zjhm...",
   *   operation: "archive"
   * });
   *
   * await linkedapi.manageConversation.result(workflow.workflowId);
   * console.log("Conversation updated successfully");
   * ```
   */
  public manageConversation: ManageConversation;

  /**
   * Retrieve the conversations of the standard LinkedIn inbox, newest activity first.
   *
   * Covers the Focused inbox and one-to-one conversations with a member: group chats, conversations with
   * a company or a sponsored sender, the Other inbox and archived conversations are not included.
   * `limit` is 1-500, 50 by default; `newerThan` keeps only conversations whose last activity is within
   * that duration (`12h`, `5d`, `2w`, `3mo`; above three weeks, use months). The result is not stored.
   *
   * To load a conversation's messages, pass its `hashedUrl` to {@link syncConversation} as `personUrl`.
   *
   * @param params - Optional `limit` and `newerThan`
   * @returns Promise resolving to the conversations, newest activity first
   *
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-threads/ st.retrieveThreads Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.retrieveThreads.execute({ limit: 100, newerThan: "2w" });
   * const { data } = await linkedapi.retrieveThreads.result(workflow.workflowId);
   *
   * for (const thread of data ?? []) {
   *   console.log(thread.name, thread.lastMessageAt, thread.hashedUrl);
   * }
   * ```
   */
  public readonly retrieveThreads: RetrieveThreads;

  /**
   * Send a message to a LinkedIn user via Sales Navigator.
   *
   * This method sends a direct message to a person using Sales Navigator's messaging capabilities.
   * Sales Navigator allows messaging people who are not connections and provides enhanced messaging features.
   *
   * @param params - Parameters including the person's URL, message text, and subject line
   * @returns Promise resolving to the message sending action
   *
   * @see {@link https://linkedapi.io/docs/sending-message/ Sending Messages Documentation}
   * @see {@link https://linkedapi.io/docs/action-nv-send-message/ nv.sendMessage Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.nvSendMessage.execute({
   *   personUrl: "https://www.linkedin.com/in/john-doe",
   *   text: "Hi John! I'm reaching out regarding potential collaboration opportunities.",
   *   subject: "Partnership Opportunity"
   * });
   *
   * await linkedapi.nvSendMessage.result(workflow.workflowId);
   * console.log("Sales Navigator message sent successfully");
   * ```
   */
  public nvSendMessage: NvSendMessage;

  /**
   * Load the Sales Navigator message history with a person.
   *
   * This method finds the person's Sales Navigator threads and reads each of them, so you can read the history
   * together with the messages the inbox captures through {@link pollInbox} with `personUrl`. Run it once per
   * person – not to check for new messages: those arrive through the inbox enabled by {@link nvSyncInbox}.
   *
   * `days` (1-90, 30 by default) is the syncing period, not the depth of history: it sets how many days
   * new messages keep being added to the loaded history, until the returned `syncUntil`. Running the action
   * again keeps the accumulated history and never shortens the period.
   *
   * @param params - Parameters including the person's URL and, optionally, how many days to sync for
   * @returns Promise resolving to the sync action with the `syncUntil` deadline
   *
   * @see {@link https://linkedapi.io/docs/working-with-conversations/ Loading Conversation History Documentation}
   * @see {@link https://linkedapi.io/docs/action-nv-sync-conversation/ nv.syncConversation Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.nvSyncConversation.execute({
   *   personUrl: "https://www.linkedin.com/in/john-doe",
   *   days: 14
   * });
   *
   * const { syncUntil } = await linkedapi.nvSyncConversation.result(workflow.workflowId);
   * console.log(`Sales Navigator conversation synced, updates continue until ${syncUntil}`);
   * ```
   */
  public nvSyncConversation: NvSyncConversation;

  /**
   * Enable whole-inbox monitoring for Sales Navigator messaging.
   *
   * This method enables monitoring of your entire Sales Navigator inbox, preparing it for future
   * message polling with {@link pollInbox}. Unlike {@link nvSyncConversation}, it is not scoped to a
   * single person: once enabled, all Sales Navigator conversations are monitored. This action takes no
   * parameters and returns no data. It can fail with a `noSalesNavigator` error if the account does not
   * have Sales Navigator.
   *
   * @param params - No parameters are required
   * @returns Promise resolving to the sync action
   *
   * @see {@link https://linkedapi.io/docs/working-with-conversations/ Working with Conversations Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.nvSyncInbox.execute({});
   *
   * await linkedapi.nvSyncInbox.result(workflow.workflowId);
   * console.log("Sales Navigator inbox monitoring enabled and ready for polling");
   * ```
   */
  public nvSyncInbox: NvSyncInbox;

  /**
   * Manage a Sales Navigator conversation thread.
   *
   * This method applies a management operation to a Sales Navigator conversation thread identified by its
   * `threadId` (as returned by {@link pollInbox} or {@link pollConversations}, or read from an open
   * conversation URL). Supported operations are `archive` and `unarchive`. This action returns no data and
   * can fail with a `noSalesNavigator` error if the account does not have Sales Navigator, or a
   * `threadNotFound` error if the thread does not exist.
   *
   * @param params - Parameters including the thread id and the operation to apply
   * @returns Promise resolving to the management action
   *
   * @see {@link https://linkedapi.io/docs/working-with-conversations/ Working with Conversations Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.nvManageConversation.execute({
   *   threadId: "2-Zjhm...",
   *   operation: "archive"
   * });
   *
   * await linkedapi.nvManageConversation.result(workflow.workflowId);
   * console.log("Sales Navigator conversation updated successfully");
   * ```
   */
  public nvManageConversation: NvManageConversation;

  /**
   * Poll multiple conversations to retrieve message history and new messages.
   *
   * @deprecated Legacy, kept working for existing integrations. Use {@link pollInbox} with `personUrl`: it
   * returns the same history together with the messages the inbox captured, and does not fail for people
   * whose history was never loaded.
   *
   * This method retrieves messages from one or more previously synced conversations using direct HTTP requests.
   * Unlike syncing, polling is fast and can be done continuously to get real-time message updates.
   * You can specify a timestamp to get only messages since that time.
   *
   * @param conversations - Array of conversation requests specifying person URLs, types, and optional timestamps
   * @returns Promise resolving to a response containing conversation data and messages
   *
   * @see {@link https://linkedapi.io/docs/working-with-conversations/ Working with Conversations Documentation}
   *
   * @example
   * ```typescript
   * // Poll multiple conversations
   * const pollResponse = await linkedapi.pollConversations([
   *   {
   *     personUrl: "https://www.linkedin.com/in/john-doe",
   *     type: "st",
   *     since: "2023-01-01T00:00:00Z"
   *   },
   *   {
   *     personUrl: "https://www.linkedin.com/in/jane-smith",
   *     type: "nv"
   *   }
   * ]);
   *
   * if (pollResponse.success) {
   *   pollResponse.result?.forEach(conversation => {
   *     console.log(`Conversation with ${conversation.personUrl}:`);
   *     console.log(`Messages: ${conversation.messages.length}`);
   *
   *     conversation.messages.forEach(message => {
   *       console.log(`${message.sender}: ${message.text}`);
   *     });
   *   });
   * } else {
   *   console.error("Polling failed:", pollResponse.error?.message);
   * }
   * ```
   */
  public async pollConversations(
    conversations: TConversationPollRequest[],
  ): Promise<TMappedResponse<TConversationPollResult[]>> {
    try {
      const response = await this.httpClient.post<TConversationPollResult[]>(
        '/conversations/poll',
        conversations,
      );
      if (response.success && response.result) {
        return {
          data: response.result,
          errors: [],
        };
      } else {
        return {
          data: undefined,
          errors: [
            {
              type: response.error?.type as TLinkedApiActionErrorType,
              message: response.error?.message ?? '',
            },
          ],
        };
      }
    } catch (error) {
      if (error instanceof LinkedApiError && (error.type as unknown) === 'conversationsNotSynced') {
        return {
          data: undefined,
          errors: [
            {
              type: error.type as TLinkedApiActionErrorType,
              message: error.message,
            },
          ],
        };
      }
      throw error;
    }
  }

  /**
   * Poll the monitored inbox to retrieve new messages, or the whole conversation with one person.
   *
   * This is the default way to read messages. Without `personUrl`, it reads messages from the inbox
   * previously enabled via {@link syncInbox}, {@link nvSyncInbox} or {@link rcSyncInbox}, across every
   * conversation, newest-first. You can optionally filter by `since` timestamp, messaging `type`, and `threadId`.
   *
   * With `personUrl`, it returns the whole known conversation with that person instead: the messages the
   * inbox captured together with the history loaded by {@link syncConversation} / {@link nvSyncConversation},
   * each message once, plus `threads` with `historyFrom` and `historyComplete`. In this shape `threadId` may be
   * `null` and each message carries `inboxMessageId`, its `id` in the result without `personUrl`. A hashed
   * person URL always matches; a Recruiter profile URL (https://www.linkedin.com/talent/profile/…)
   * matches Recruiter messages. A public URL matches once Linked API knows that person's public URL.
   *
   * @param request - Optional filters: `since` timestamp, `type` ("st" | "nv" | "rc"), `threadId`, and `personUrl`
   * @returns Promise resolving to a response containing the inbox messages, or the person's messages and threads
   *
   * @see {@link https://linkedapi.io/docs/monitoring-inbox/ Monitoring Inbox Documentation}
   *
   * @example
   * ```typescript
   * const pollResponse = await linkedapi.pollInbox({
   *   type: "st",
   *   since: "2025-01-01T00:00:00Z",
   * });
   *
   * if (pollResponse.data) {
   *   pollResponse.data.messages.forEach((message) => {
   *     console.log(`${message.sender} in ${message.threadId}: ${message.text}`);
   *   });
   * } else {
   *   console.error("Polling failed:", pollResponse.errors);
   * }
   *
   * // The whole known conversation with one person
   * const { data } = await linkedapi.pollInbox({
   *   personUrl: "https://www.linkedin.com/in/john-doe",
   * });
   * data?.threads.forEach((thread) => {
   *   console.log(`${thread.threadId ?? "(unknown)"}: complete=${thread.historyComplete}`);
   * });
   * ```
   */
  public pollInbox(
    request: TInboxPersonPollRequest,
  ): Promise<TMappedResponse<TInboxPersonPollResult>>;
  public pollInbox(request?: TInboxPollRequest): Promise<TMappedResponse<TInboxPollResult>>;
  public pollInbox(
    request: TInboxPollRequest & { personUrl?: string },
  ): Promise<TMappedResponse<TInboxPollResult | TInboxPersonPollResult>>;
  public async pollInbox(
    request: TInboxPollRequest & { personUrl?: string } = {},
  ): Promise<TMappedResponse<TInboxPollResult | TInboxPersonPollResult>> {
    const response = await this.httpClient.post<TInboxPollResult | TInboxPersonPollResult>(
      '/inbox/poll',
      request,
    );
    if (response.success && response.result) {
      return {
        data: response.result,
        errors: [],
      };
    }
    return {
      data: undefined,
      errors: [
        {
          type: response.error?.type as TLinkedApiActionErrorType,
          message: response.error?.message ?? '',
        },
      ],
    };
  }

  /**
   * Poll the monitored network to retrieve connection activity events.
   *
   * This method reads network events from the network previously enabled for monitoring via
   * {@link syncNetwork}, using a direct HTTP request. It returns events across the whole monitored
   * network, newest-first. You can optionally filter by `since` timestamp and event `type`.
   *
   * @param request - Optional filters: `since` timestamp and `type`
   * @returns Promise resolving to a response containing the network events
   *
   * @example
   * ```typescript
   * const pollResponse = await linkedapi.pollNetwork({
   *   type: "connectionAccepted",
   *   since: "2025-01-01T00:00:00Z",
   * });
   *
   * if (pollResponse.data) {
   *   pollResponse.data.events.forEach((event) => {
   *     console.log(`${event.type} ${event.personUrl} at ${event.detectedAt}`);
   *   });
   * } else {
   *   console.error("Polling failed:", pollResponse.errors);
   * }
   * ```
   */
  public async pollNetwork(
    request: TNetworkPollRequest = {},
  ): Promise<TMappedResponse<TNetworkPollResult>> {
    const response = await this.httpClient.post<TNetworkPollResult>('/network/poll', request);
    if (response.success && response.result) {
      return {
        data: response.result,
        errors: [],
      };
    }
    return {
      data: undefined,
      errors: [
        {
          type: response.error?.type as TLinkedApiActionErrorType,
          message: response.error?.message ?? '',
        },
      ],
    };
  }

  /**
   * Create a signal: one thing for the account to watch on LinkedIn.
   *
   * The `type` decides the target: `personPosts` takes `personUrl`, `companyPosts` takes `companyUrl`,
   * `postSearch` takes `term` (a phrase or up to three) and an optional `filter`, `postEngagement`
   * takes `postUrl` or `myPosts: true`, `listAlerts` takes `listId` (one of the account's own Sales
   * Navigator lists), and `network` and `profileViewers` take none. Creating a signal
   * that already exists on the account returns that signal instead of a second one.
   *
   * @param params - The signal `type`, its target fields and an optional `label`
   * @returns Promise resolving to the signal
   * @throws LinkedApiError `invalidRequestPayload` or `signalLimitReached`
   *
   * @see {@link https://linkedapi.io/docs/managing-signals/ Managing Signals Documentation}
   *
   * @example
   * ```typescript
   * const { data: signal } = await linkedapi.createSignal({
   *   type: "personPosts",
   *   personUrl: "https://www.linkedin.com/in/john-doe",
   *   label: "lead-1042",
   * });
   * console.log(signal?.id, signal?.status);
   * ```
   */
  public async createSignal(params: TCreateSignalParams): Promise<TMappedResponse<TSignal>> {
    return this.mapSignalResponse(await this.httpClient.post<TSignal>('/signals', params));
  }

  /**
   * List the account's signals, optionally only those of one `type` or `status`.
   *
   * @param params - Optional `type` and `status` filters
   * @returns Promise resolving to the signals
   *
   * @see {@link https://linkedapi.io/docs/managing-signals/ Managing Signals Documentation}
   *
   * @example
   * ```typescript
   * const { data } = await linkedapi.getSignals({ status: "active" });
   * data?.signals.forEach((signal) => console.log(signal.id, signal.type, signal.nextCheckAt));
   * ```
   */
  public async getSignals(
    params: TGetSignalsParams = {},
  ): Promise<TMappedResponse<TGetSignalsResult>> {
    const query = new URLSearchParams(
      Object.entries(params).filter((entry): entry is [string, string] => entry[1] !== undefined),
    ).toString();

    return this.mapSignalResponse(
      await this.httpClient.get<TGetSignalsResult>(query ? `/signals?${query}` : '/signals'),
    );
  }

  /**
   * Retrieve one signal.
   *
   * @param params - The `signalId`
   * @returns Promise resolving to the signal
   * @throws LinkedApiError `signalNotFound`
   *
   * @see {@link https://linkedapi.io/docs/managing-signals/ Managing Signals Documentation}
   */
  public async getSignal({ signalId }: TSignalIdParams): Promise<TMappedResponse<TSignal>> {
    return this.mapSignalResponse(await this.httpClient.get<TSignal>(buildSignalPath(signalId)));
  }

  /**
   * Pause a signal. A paused signal is not checked; its events stay available. Pausing a paused
   * signal succeeds and changes nothing.
   *
   * @param params - The `signalId`
   * @returns Promise resolving to the signal
   * @throws LinkedApiError `signalNotFound` or `signalStopped`
   *
   * @see {@link https://linkedapi.io/docs/managing-signals/ Managing Signals Documentation}
   */
  public async pauseSignal({ signalId }: TSignalIdParams): Promise<TMappedResponse<TSignal>> {
    return this.mapSignalResponse(
      await this.httpClient.post<TSignal>(`${buildSignalPath(signalId)}/pause`),
    );
  }

  /**
   * Resume a paused signal. Its first check reports what appeared while it was paused, as far as
   * LinkedIn still shows it. Resuming an active signal succeeds and changes nothing.
   *
   * @param params - The `signalId`
   * @returns Promise resolving to the signal
   * @throws LinkedApiError `signalNotFound`, `signalStopped` or `signalLimitReached`
   *
   * @see {@link https://linkedapi.io/docs/managing-signals/ Managing Signals Documentation}
   */
  public async resumeSignal({ signalId }: TSignalIdParams): Promise<TMappedResponse<TSignal>> {
    return this.mapSignalResponse(
      await this.httpClient.post<TSignal>(`${buildSignalPath(signalId)}/resume`),
    );
  }

  /**
   * Delete a signal. Its checks stop at once; the events it already produced stay available
   * through {@link pollSignals}.
   *
   * @param params - The `signalId`
   * @returns Promise resolving to `{ deleted: true }`
   * @throws LinkedApiError `signalNotFound`
   *
   * @see {@link https://linkedapi.io/docs/managing-signals/ Managing Signals Documentation}
   */
  public async deleteSignal({
    signalId,
  }: TSignalIdParams): Promise<TMappedResponse<TDeleteSignalResult>> {
    return this.mapSignalResponse(
      await this.httpClient.delete<TDeleteSignalResult>(buildSignalPath(signalId)),
    );
  }

  /**
   * Poll the events your signals detected, newest first, across every signal of the account unless
   * filtered by `signalId`, `signalType` or `eventType`.
   *
   * Pass `since`: without it every retained event is returned. On each next request, pass the
   * `detectedAt` of the newest event you have and process each event once by its `id`.
   *
   * @param request - Optional `since`, `signalId`, `signalType` and `eventType`
   * @returns Promise resolving to the events
   *
   * @see {@link https://linkedapi.io/docs/signal-events/ Receiving Events Documentation}
   *
   * @example
   * ```typescript
   * const { data } = await linkedapi.pollSignals({ since: "2026-10-12T00:00:00Z" });
   * for (const event of data?.events ?? []) {
   *   if (event.type === "postPublished") {
   *     console.log(event.label, event.post.url);
   *   }
   * }
   * ```
   */
  public async pollSignals(
    request: TSignalPollRequest = {},
  ): Promise<TMappedResponse<TSignalPollResult>> {
    return this.mapSignalResponse(
      await this.httpClient.post<TSignalPollResult>('/signals/poll', request),
    );
  }

  /**
   * Retrieve detailed information about a LinkedIn person profile.
   *
   * This method fetches comprehensive data about a person from their LinkedIn profile,
   * including basic information, experience, education, skills, and more based on the specified parameters.
   *
   * @param params - Parameters specifying the person URL and what data to retrieve
   * @returns Promise resolving to an object containing the person's profile data
   *
   * @see {@link https://linkedapi.io/docs/visiting-person-page/ Visiting Person Page Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-open-person-page/ st.openPersonPage Action Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-person-experience/ st.retrievePersonExperience Child Action}
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-person-education/ st.retrievePersonEducation Child Action}
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-person-skills/ st.retrievePersonSkills Child Action}
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-person-languages/ st.retrievePersonLanguages Child Action}
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-person-contact-info/ st.retrievePersonContactInfo Child Action}
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-person-posts/ st.retrievePersonPosts Child Action}
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-person-comments/ st.retrievePersonComments Child Action}
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-person-reactions/ st.retrievePersonReactions Child Action}
   *
   * @example
   * ```typescript
   * // Fetch comprehensive person information with type-safe parameters
   * const workflow = await linkedapi.fetchPerson.execute({
   *   personUrl: "https://www.linkedin.com/in/john-doe",
   *   retrieveExperience: true,
   *   retrieveEducation: true,
   *   retrieveSkills: true,
   *   retrieveLanguages: true,
   *   retrieveContactInfo: true,
   *   retrievePosts: true,
   *   retrieveComments: true,
   *   retrieveReactions: true,
   *   postsRetrievalConfig: {
   *     limit: 10,
   *     since: "2024-01-01"
   *   },
   *   commentsRetrievalConfig: {
   *     limit: 5,
   *     since: "2024-01-01"
   *   },
   *   reactionsRetrievalConfig: {
   *     limit: 3,
   *     since: "2024-01-01"
   *   }
   * });
   *
   * const personResult = await linkedapi.fetchPerson.result(workflow.workflowId);
   * if (personResult.data) {
   *   console.log("Person name:", personResult.data.name);
   *   console.log("Headline:", personResult.data.headline);
   *   console.log("Experience:", personResult.data.experiences); // TypeScript knows this exists
   *   console.log("Email:", personResult.data.contactInfo?.email); // null when LinkedIn does not show it
   *   console.log("Posts:", personResult.data.posts); // TypeScript knows this exists
   * }
   * ```
   *
   * @example
   * ```typescript
   * // Simple fetch without additional data - no config objects needed
   * const workflow = await linkedapi.fetchPerson.execute({
   *   personUrl: "https://www.linkedin.com/in/john-doe"
   * });
   *
   * const basicResult = await linkedapi.fetchPerson.result(workflow.workflowId);
   * if (basicResult.data) {
   *   console.log("Basic info:", basicResult.data.name, basicResult.data.headline);
   * }
   * ```
   */
  public fetchPerson: FetchPerson;

  /**
   * Find the email address of a LinkedIn person by their profile URL.
   *
   * The address comes from the person's Contact info, from an email-finding provider, or both,
   * as `source` says (default `contactInfo`, which is free). Provider lookups are paid with
   * enrichment credits: a lookup uses 1 credit only when `providerStatus` is `found`. With a paid
   * source and no credits, `execute` throws `insufficientEnrichmentCredits`.
   *
   * The action opens the person's profile (one `stPersonProfileViews`) and, when it needs the
   * company's website, their current company page (one `stCompanyPageViews`).
   *
   * @param params - The person's URL, `source`, and `requireWorkEmail` (only with `contactInfoThenProvider`)
   * @returns Promise resolving to the addresses found and the provider status
   *
   * @see {@link https://linkedapi.io/docs/finding-person-email/ Finding a Person's Email}
   * @see {@link https://linkedapi.io/docs/action-st-find-person-email/ st.findPersonEmail Action Documentation}
   * @see {@link https://linkedapi.io/docs/enrichment-credits/ Enrichment Credits}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.findPersonEmail.execute({
   *   personUrl: "https://www.linkedin.com/in/john-doe",
   *   source: "contactInfoThenProvider",
   *   requireWorkEmail: true
   * });
   *
   * const emailResult = await linkedapi.findPersonEmail.result(workflow.workflowId);
   * if (emailResult.data) {
   *   console.log("Emails:", emailResult.data.emails);
   *   console.log("Provider status:", emailResult.data.providerStatus);
   * }
   * ```
   */
  public findPersonEmail: FindPersonEmail;

  /**
   * Find the LinkedIn profile of the person behind an email address.
   *
   * The lookup uses 10 enrichment credits only when a profile is found (`providerStatus` is
   * `found`); otherwise `personUrl` is `null` and nothing is charged. With fewer than 10 credits,
   * `execute` throws `insufficientEnrichmentCredits`. It opens no LinkedIn page and counts against
   * no account limit. To read the profile, pass the returned `personUrl` to `fetchPerson`.
   *
   * @param params - The email address to look up
   * @returns Promise resolving to the profile URL and the provider status
   *
   * @see {@link https://linkedapi.io/docs/finding-profile-by-email/ Finding a Profile by Email}
   * @see {@link https://linkedapi.io/docs/action-st-find-person-by-email/ st.findPersonByEmail Action Documentation}
   * @see {@link https://linkedapi.io/docs/enrichment-credits/ Enrichment Credits}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.findPersonByEmail.execute({
   *   email: "jane.doe@acme.com"
   * });
   *
   * const lookupResult = await linkedapi.findPersonByEmail.result(workflow.workflowId);
   * if (lookupResult.data?.personUrl) {
   *   console.log("Profile:", lookupResult.data.personUrl);
   * }
   * ```
   */
  public findPersonByEmail: FindPersonByEmail;

  /**
   * Retrieve person information via Sales Navigator.
   *
   * This method opens a person's profile page in Sales Navigator and retrieves their information.
   * Sales Navigator provides enhanced data and is useful for sales prospecting activities.
   *
   * @param params - Parameters including the person's public or hashed LinkedIn URL and data options
   * @returns Promise resolving to an object containing Sales Navigator person data
   *
   * @see {@link https://linkedapi.io/docs/visiting-person-page/ Visiting Person Page Documentation}
   * @see {@link https://linkedapi.io/docs/action-nv-open-person-page/ nv.openPersonPage Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.nvFetchPerson.execute({
   *   personHashedUrl: "https://www.linkedin.com/in/ABC123",
   * });
   *
   * const personResult = await linkedapi.nvFetchPerson.result(workflow.workflowId);
   * console.log("Sales Navigator data:", personResult.data);
   * ```
   */
  public nvFetchPerson: NvFetchPerson;

  /**
   * Retrieve detailed information about a LinkedIn company profile.
   *
   * This method fetches comprehensive data about a company from their LinkedIn page,
   * including basic information, employee data, posts, and more based on the specified parameters.
   *
   * @param params - Parameters specifying the company URL and what data to retrieve
   * @returns Promise resolving to an object containing the company's profile data
   *
   * @see {@link https://linkedapi.io/docs/action-st-open-company-page/ st.openCompanyPage Action Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-company-employees/ st.retrieveCompanyEmployees Child Action}
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-company-dms/ st.retrieveCompanyDMs Child Action}
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-company-posts/ st.retrieveCompanyPosts Child Action}
   *
   * @example
   * ```typescript
   * // Fetch company information with employees and posts (new simplified syntax)
   * const workflow = await linkedapi.fetchCompany.execute({
   *   companyUrl: "https://www.linkedin.com/company/microsoft",
   *   retrieveEmployees: true,
   *   retrievePosts: true,
   *   retrieveDMs: true,
   *   employeesRetrievalConfig: {
   *     limit: 5,
   *     filter: {
   *       firstName: 'John',
   *       lastName: 'Doe',
   *       position: 'engineer',
   *       locations: ['United States'],
   *       industries: ['Software Development', 'Robotics Engineering'],
   *       schools: ['Stanford University', 'Harvard University'],
   *     },
   *   },
   *   postsRetrievalConfig: { limit: 10, since: "2024-01-01" },
   *   dmsRetrievalConfig: { limit: 3 }
   * });
   *
   * const companyResult = await linkedapi.fetchCompany.result(workflow.workflowId);
   * if (companyResult.data) {
   *   console.log("Company name:", companyResult.data.name);
   *   console.log("Employee count:", companyResult.data.employees?.length);
   *   console.log("Posts:", companyResult.data.posts?.length);
   * }
   * ```
   */
  public fetchCompany: FetchCompany;

  /**
   * Retrieve company information via Sales Navigator.
   *
   * This method opens a company's profile page in Sales Navigator and retrieves their information.
   * Sales Navigator provides enhanced company data and is useful for B2B sales prospecting.
   *
   * @param params - Parameters including the company's public or hashed LinkedIn URL and data options
   * @returns Promise resolving to an object containing Sales Navigator company data
   *
   * @see {@link https://linkedapi.io/docs/action-nv-open-company-page/ nv.openCompanyPage Action Documentation}
   * @see {@link https://linkedapi.io/docs/action-nv-retrieve-company-employees/ nv.retrieveCompanyEmployees Child Action}
   * @see {@link https://linkedapi.io/docs/action-nv-retrieve-company-dms/ nv.retrieveCompanyDMs Child Action}
   *
   * @example
   * ```typescript
   * // Sales Navigator company fetch (new simplified syntax)
   * const workflow = await linkedapi.nvFetchCompany.execute({
   *   companyHashedUrl: 'https://www.linkedin.com/sales/company/1035',
   *   retrieveEmployees: true,
   *   retrieveDMs: true,
   *   employeesRetrievalConfig: {
   *     limit: 1,
   *     filter: {
   *       positions: ['Manager', 'Engineer'],
   *       yearsOfExperiences: ['threeToFive', 'sixToTen'],
   *       industries: ['Software Development', 'Robotics Engineering'],
   *       schools: ['Stanford University', 'Harvard University'],
   *     },
   *   },
   *   dmsRetrievalConfig: {
   *     limit: 2,
   *   },
   * });
   *
   * const companyResult = await linkedapi.nvFetchCompany.result(workflow.workflowId);
   * if (companyResult.data) {
   *   console.log("Company name:", companyResult.data.name);
   *   console.log("Employees:", companyResult.data.employees?.length);
   *   console.log("Decision makers:", companyResult.data.dms?.length);
   * }
   * ```
   */
  public nvFetchCompany: NvFetchCompany;

  /**
   * Retrieve detailed information about a LinkedIn post.
   *
   * This method fetches comprehensive data about a specific LinkedIn post,
   * including content, author information, engagement metrics, and comments.
   *
   * @param params - Parameters specifying the post URL
   * @returns Promise resolving to an object containing the post data
   *
   * @see {@link https://linkedapi.io/docs/action-st-open-post/ st.openPost Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.fetchPost.execute({
   *   postUrl: "https://www.linkedin.com/posts/john-doe_activity-123456789"
   * });
   *
   * const result = await linkedapi.fetchPost.result(workflow.workflowId);
   * if (result.data) {
   *   console.log("Post content:", result.data.text);
   *   console.log("Author:", result.data.author);
   *   console.log("Reactions:", result.data.reactions);
   * }
   * ```
   */
  public fetchPost: FetchPost;

  /**
   * Retrieve detailed information about a LinkedIn job.
   *
   * This method fetches comprehensive data about a specific LinkedIn job,
   * including company, location, salary, description, and application details.
   *
   * @param params - Parameters specifying the job URL
   * @returns Promise resolving to an object containing the job data
   *
   * @see {@link https://linkedapi.io/docs/action-st-open-job/ st.openJob Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.fetchJob.execute({
   *   jobUrl: "https://www.linkedin.com/jobs/view/4416248954/"
   * });
   *
   * const result = await linkedapi.fetchJob.result(workflow.workflowId);
   * if (result.data) {
   *   console.log("Job title:", result.data.title);
   *   console.log("Company:", result.data.companyName);
   * }
   * ```
   */
  public fetchJob: FetchJob;

  public retrieveTrackedJobs: RetrieveTrackedJobs;
  public saveJob: SaveJob;
  public unsaveJob: UnsaveJob;
  public setJobStage: SetJobStage;
  public archiveJob: ArchiveJob;
  public unarchiveJob: UnarchiveJob;
  public deleteTrackedJob: DeleteTrackedJob;

  /**
   * Search for companies on LinkedIn using standard search.
   *
   * This method performs a company search on LinkedIn using the standard search interface.
   * You can filter by various criteria like location, industry, company size, and more.
   *
   * @param params - Search parameters including keywords, filters, and pagination options
   * @returns Promise resolving to an object containing an array of company search results
   *
   * @see {@link https://linkedapi.io/docs/action-st-search-companies/ st.searchCompanies Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.searchCompanies.execute({
   *   term: "software development",
   *   filter: {
   *     locations: ["San Francisco", "New York"],
   *     industries: ["Software Development", "IT Services and IT Consulting"],
   *     sizes: ["51-200", "201-500"]
   *   },
   *   limit: 25
   * });
   *
   * const companiesResult = await linkedapi.searchCompanies.result(workflow.workflowId);
   * if (companiesResult.data) {
   *   console.log("Found companies:", companiesResult.data.length);
   * }
   * ```
   */
  public searchCompanies: SearchCompanies;

  /**
   * Search for companies on LinkedIn using Sales Navigator.
   *
   * This method performs a company search using Sales Navigator's advanced search capabilities.
   * Sales Navigator provides more detailed filtering options and enhanced company data.
   *
   * @param params - Sales Navigator search parameters with advanced filtering options
   * @returns Promise resolving to an object containing an array of Sales Navigator company results
   *
   * @see {@link https://linkedapi.io/docs/action-nv-search-companies/ nv.searchCompanies Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.nvSearchCompanies.execute({
   *   term: "fintech startup",
   *   filter: {
   *     locations: ["United States"],
   *     industries: ["Financial Services"],
   *     sizes: ["11-50"],
   *     annualRevenue: {
   *       min: "0",
   *       max: "2.5"
   *     }
   *   },
   *   limit: 50
   * });
   *
   * const companiesResult = await linkedapi.nvSearchCompanies.result(workflow.workflowId);
   * if (companiesResult.data) {
   *   console.log("Sales Navigator companies:", companiesResult.data.length);
   * }
   * ```
   */
  public nvSearchCompanies: NvSearchCompanies;

  /**
   * Search for people on LinkedIn using standard search.
   *
   * This method performs a people search on LinkedIn using the standard search interface.
   * You can filter by keywords, location, current company, past company, industry, and more.
   *
   * @param params - Search parameters including keywords, filters, and pagination options
   * @returns Promise resolving to an object containing an array of people search results
   *
   * @see {@link https://linkedapi.io/docs/action-st-search-people/ st.searchPeople Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.searchPeople.execute({
   *   term: "software engineer React",
   *   filter: {
   *     locations: ["San Francisco Bay Area"],
   *     currentCompanies: ["Google", "Facebook", "Apple"],
   *     industries: ["Software Development"]
   *   },
   *   limit: 50
   * });
   *
   * const result = await linkedapi.searchPeople.result(workflow.workflowId);
   * if (result.data) {
   *   console.log("Found professionals:", result.data.length);
   * }
   * ```
   */
  public searchPeople: SearchPeople;

  /**
   * Search for jobs on LinkedIn using standard search.
   *
   * This method performs a job search on LinkedIn using the standard search interface.
   * You can filter by location, date posted, experience level, employment type, workplace type, and more.
   *
   * LinkedIn serves either a classic or an AI-powered jobs search, and the two do not offer the
   * same refinements. Pass `filter` for the classic one or `preferences` for the AI-powered one,
   * never both.
   *
   * @param params - Search parameters including keywords, filters, and pagination options
   * @returns Promise resolving to an object containing an array of job search results
   *
   * @see {@link https://linkedapi.io/docs/action-st-search-jobs/ st.searchJobs Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.searchJobs.execute({
   *   term: "product manager",
   *   location: "San Francisco, California, United States",
   *   filter: {
   *     experienceLevels: ["midSeniorLevel", "director"],
   *     workplaceTypes: ["remote", "hybrid"]
   *   },
   *   limit: 25
   * });
   *
   * const jobsResult = await linkedapi.searchJobs.result(workflow.workflowId);
   * if (jobsResult.data) {
   *   console.log("Found jobs:", jobsResult.data.length);
   * }
   * ```
   */
  public searchJobs: SearchJobs;

  /**
   * Search for posts on LinkedIn using standard search.
   *
   * This method performs a content search on LinkedIn using the standard search interface.
   * You can filter by sort order, date posted, content type, who posted, the people and companies
   * a post comes from or mentions, and the author's company or industry.
   *
   * Either `term` or `customSearchUrl` must be provided. When `customSearchUrl` is given, `filter`
   * is ignored entirely and only the facets already encoded in the URL are applied. `limit` defaults
   * to 10 and may go up to 100, or up to 20 when child actions are attached.
   *
   * Each entry of the five person and company filters is a name, or `{ name, id }`, and both forms
   * can be mixed in one array. `id` is any identifier of the person or company (URN or LinkedIn
   * URL) and pins the filter to exactly them; a name alone may match a namesake. When an entry cannot
   * be applied, the action fails with `filterNotApplied` rather than filtering by somebody else.
   *
   * @param params - Search parameters including the term, filters, and result limit
   * @returns Promise resolving to an object containing an array of post search results
   *
   * @see {@link https://linkedapi.io/docs/action-st-search-posts/ st.searchPosts Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.searchPosts.execute({
   *   term: "climate tech",
   *   limit: 20,
   *   filter: {
   *     sort: "latest",
   *     datePosted: "pastWeek",
   *     contentType: "images",
   *     postedBy: ["firstConnections", "peopleYouFollow"],
   *     fromMembers: [{ name: "Bill Gates", id: "urn:li:member:251749025" }],
   *     fromCompanies: ["Example Company"]
   *   }
   * });
   *
   * const postsResult = await linkedapi.searchPosts.result(workflow.workflowId);
   * if (postsResult.data) {
   *   console.log("Found posts:", postsResult.data.length);
   * }
   * ```
   */
  public searchPosts: SearchPosts;

  /**
   * Search for people on LinkedIn using Sales Navigator.
   *
   * This method performs a people search using Sales Navigator's advanced search capabilities.
   * Sales Navigator provides more sophisticated filtering options and enhanced prospect data.
   *
   * @param params - Sales Navigator search parameters with advanced filtering options
   * @returns Promise resolving to an object containing an array of Sales Navigator people results
   *
   * @see {@link https://linkedapi.io/docs/action-nv-search-people/ nv.searchPeople Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.nvSearchPeople.execute({
   *   term: "VP Marketing B2B SaaS",
   *   filter: {
   *     locations: ["United States"],
   *     currentCompanies: ["Salesforce", "HubSpot"],
   *     position: "VP"
   *   },
   *   limit: 25
   * });
   *
   * const result = await linkedapi.nvSearchPeople.result(workflow.workflowId);
   * if (result.data) {
   *   console.log("Sales Navigator prospects:", result.data.length);
   * }
   * ```
   */
  public nvSearchPeople: NvSearchPeople;

  /**
   * Search Recruiter Lite candidates by keywords, Advanced Search filters or a custom search URL.
   *
   * Requires the Plus plan and an active Recruiter Lite seat.
   * @see {@link https://linkedapi.io/docs/action-rc-search-people/ rc.searchPeople Action Documentation}
   * @see {@link https://linkedapi.io/docs/recruiter-lite-overview/ Recruiter Lite Requirements}
   */
  public rcSearchPeople: RcSearchPeople;

  /**
   * Read a Recruiter Lite profile. Basic information defaults to true; recruitingActivity is optional.
   *
   * Requires the Plus plan and an active Recruiter Lite seat.
   * @see {@link https://linkedapi.io/docs/action-rc-open-person-page/ rc.openPersonPage Action Documentation}
   * @see {@link https://linkedapi.io/docs/recruiter-lite-overview/ Recruiter Lite Requirements}
   */
  public rcFetchPerson: RcFetchPerson;

  /**
   * Retrieve active projects from the Recruiter Lite seat.
   *
   * Requires the Plus plan and an active Recruiter Lite seat.
   * @see {@link https://linkedapi.io/docs/action-rc-retrieve-projects/ rc.retrieveProjects Action Documentation}
   * @see {@link https://linkedapi.io/docs/recruiter-lite-overview/ Recruiter Lite Requirements}
   */
  public rcRetrieveProjects: RcRetrieveProjects;

  /**
   * Retrieve candidates from all project stages or one selected stage.
   *
   * Requires the Plus plan and an active Recruiter Lite seat.
   * @see {@link https://linkedapi.io/docs/action-rc-retrieve-project-candidates/ rc.retrieveProjectCandidates Action Documentation}
   * @see {@link https://linkedapi.io/docs/recruiter-lite-overview/ Recruiter Lite Requirements}
   */
  public rcRetrieveProjectCandidates: RcRetrieveProjectCandidates;

  /**
   * Save a candidate to a Recruiter Lite project and report whether they were already saved.
   *
   * Requires the Plus plan and an active Recruiter Lite seat.
   * @see {@link https://linkedapi.io/docs/action-rc-save-to-project/ rc.saveToProject Action Documentation}
   * @see {@link https://linkedapi.io/docs/recruiter-lite-overview/ Recruiter Lite Requirements}
   */
  public rcSaveToProject: RcSaveToProject;

  /**
   * Create a private Recruiter Lite project with a name. Check projects before retrying a failed creation.
   *
   * Requires the Plus plan and an active Recruiter Lite seat.
   * @see {@link https://linkedapi.io/docs/action-rc-create-project/ rc.createProject Action Documentation}
   * @see {@link https://linkedapi.io/docs/recruiter-lite-overview/ Recruiter Lite Requirements}
   */
  public rcCreateProject: RcCreateProject;

  /**
   * Rename a Recruiter Lite project and optionally update its description.
   *
   * Requires the Plus plan and an active Recruiter Lite seat.
   * @see {@link https://linkedapi.io/docs/action-rc-rename-project/ rc.renameProject Action Documentation}
   * @see {@link https://linkedapi.io/docs/recruiter-lite-overview/ Recruiter Lite Requirements}
   */
  public rcRenameProject: RcRenameProject;

  /**
   * Archive a Recruiter Lite project and report whether it was already archived.
   *
   * Requires the Plus plan and an active Recruiter Lite seat.
   * @see {@link https://linkedapi.io/docs/action-rc-archive-project/ rc.archiveProject Action Documentation}
   * @see {@link https://linkedapi.io/docs/recruiter-lite-overview/ Recruiter Lite Requirements}
   */
  public rcArchiveProject: RcArchiveProject;

  /**
   * Send a new InMail by personUrl and subject, or reply by threadId. Paid credits require allowPaidCredit: true. Check the conversation before retrying a failed send.
   *
   * Requires the Plus plan and an active Recruiter Lite seat.
   * @see {@link https://linkedapi.io/docs/action-rc-send-message/ rc.sendMessage Action Documentation}
   * @see {@link https://linkedapi.io/docs/recruiter-lite-overview/ Recruiter Lite Requirements}
   */
  public rcSendMessage: RcSendMessage;

  /**
   * Enable Recruiter Lite inbox monitoring. Read captured messages with pollInbox. Sending alone does not enable monitoring.
   *
   * Requires the Plus plan and an active Recruiter Lite seat.
   * @see {@link https://linkedapi.io/docs/action-rc-sync-inbox/ rc.syncInbox Action Documentation}
   * @see {@link https://linkedapi.io/docs/recruiter-lite-overview/ Recruiter Lite Requirements}
   */
  public rcSyncInbox: RcSyncInbox;

  public nvRetrieveAlerts: NvRetrieveAlerts;
  public nvRetrieveLists: NvRetrieveLists;
  public nvDeleteList: NvDeleteList;
  public nvCreateList: NvCreateList;
  public nvDeleteSavedSearch: NvDeleteSavedSearch;
  public nvCreateSavedSearch: NvCreateSavedSearch;
  public nvRetrieveSavedSearches: NvRetrieveSavedSearches;
  public nvRenameList: NvRenameList;
  public nvRemoveAccountFromList: NvRemoveAccountFromList;
  public nvRemoveLeadFromList: NvRemoveLeadFromList;
  public nvRetrieveListAccounts: NvRetrieveListAccounts;
  public nvRetrieveListLeads: NvRetrieveListLeads;
  public nvUnsaveAccount: NvUnsaveAccount;
  public nvSaveAccount: NvSaveAccount;
  public nvUnsaveLead: NvUnsaveLead;
  public nvSaveLead: NvSaveLead;

  /**
   * Send a connection request to a LinkedIn user.
   *
   * This method sends a connection request to the specified person with an optional personalized message.
   * The request will appear in the recipient's connection requests section.
   *
   * @param params - Parameters including the person's URL and optional connection message
   * @returns Promise resolving to the connection request action
   *
   * @see {@link https://linkedapi.io/docs/working-with-invitations/ Working with Invitations Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-send-connection-request/ st.sendConnectionRequest Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.sendConnectionRequest.execute({
   *   personUrl: "https://www.linkedin.com/in/john-doe",
   *   note: "Hi John, I'd love to connect and discuss opportunities in tech!"
   * });
   *
   * await linkedapi.sendConnectionRequest.result(workflow.workflowId);
   * console.log("Connection request sent successfully");
   * ```
   */
  public sendConnectionRequest: SendConnectionRequest;

  /**
   * Check the connection status with a specific LinkedIn user.
   *
   * This method checks whether you are connected with a person, have a pending request,
   * or have no connection with them.
   *
   * @param params - Parameters including the person's URL
   * @returns Promise resolving to an object containing the connection status result
   *
   * @see {@link https://linkedapi.io/docs/checking-connection-status/ Checking Connection Status Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-check-connection-status/ st.checkConnectionStatus Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.checkConnectionStatus.execute({
   *   personUrl: "https://www.linkedin.com/in/john-doe"
   * });
   *
   * const result = await linkedapi.checkConnectionStatus.result(workflow.workflowId);
   * if (result.data) {
   *   console.log("Connection status:", result.data.connectionStatus);
   * }
   * ```
   */
  public checkConnectionStatus: CheckConnectionStatus;

  /**
   * Withdraw a previously sent connection request.
   *
   * This method withdraws a connection request that was previously sent to a person.
   * The request will be removed from their pending connection requests.
   *
   * @param params - Parameters including the person's URL
   * @returns Promise resolving to the withdrawal action
   *
   * @see {@link https://linkedapi.io/docs/working-with-invitations/ Working with Invitations Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-withdraw-connection-request/ st.withdrawConnectionRequest Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.withdrawConnectionRequest.execute({
   *   personUrl: "https://www.linkedin.com/in/john-doe"
   * });
   *
   * await linkedapi.withdrawConnectionRequest.result(workflow.workflowId);
   * console.log("Connection request withdrawn successfully");
   * ```
   */
  public withdrawConnectionRequest: WithdrawConnectionRequest;

  /**
   * Withdraw outgoing connection requests, oldest matching first. Returns no data.
   * Limit: 1–50, default 20. Omit olderThan for no age filter; above three weeks, use months.
   * No matching requests is a successful outcome. Read retrievePendingRequests to check the
   * state afterwards. Withdrawals cannot be restored; LinkedIn blocks re-inviting the same
   * person for up to three weeks.
   *
   * @see {@link https://linkedapi.io/docs/action-st-withdraw-connection-requests/ st.withdrawConnectionRequests}
   */
  public readonly withdrawConnectionRequests: WithdrawConnectionRequests;

  /**
   * Retrieve all pending connection requests you have received.
   *
   * This method fetches a list of all pending connection requests that others have sent to you.
   * You can optionally filter the results by label.
   *
   * @returns Promise resolving to an object containing an array of pending requests
   *
   * @see {@link https://linkedapi.io/docs/working-with-invitations/ Working with Invitations Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-pending-requests/ st.retrievePendingRequests Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.retrievePendingRequests.execute();
   *
   * const result = await linkedapi.retrievePendingRequests.result(workflow.workflowId);
   * if (result.data) {
   *   console.log("Pending requests:", result.data.length);
   *
   * result.data.forEach(request => {
   *   console.log(`${request.name}: ${request.headline}`);
   *   console.log(`Profile: ${request.publicUrl}`);
   * });
   * }
   * ```
   */
  public retrievePendingRequests: RetrievePendingRequests;

  /**
   * Retrieve incoming connection, company-follow, and newsletter-subscription invitations.
   *
   * This method fetches the list of received invitations from your invitation manager.
   *
   * @returns Promise resolving to an object containing an array of received invitations
   *
   * @see {@link https://linkedapi.io/docs/working-with-invitations/ Working with Invitations Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-invitations/ st.retrieveInvitations Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.retrieveInvitations.execute();
   *
   * const result = await linkedapi.retrieveInvitations.result(workflow.workflowId);
   * if (result.data) {
   *   for (const invitation of result.data) {
   *     console.log(`${invitation.invitationType}: ${invitation.name}`);
   *     if (invitation.invitationType === "connect") {
   *       console.log(`Profile: ${invitation.publicUrl}`);
   *     } else if (invitation.invitationType === "companyFollow") {
   *       console.log(`Company: ${invitation.companyUrl}`);
   *     } else {
   *       console.log(`Newsletter: ${invitation.newsletterUrl}`);
   *     }
   *   }
   * }
   * ```
   */
  public retrieveInvitations: RetrieveInvitations;

  /**
   * Retrieve the viewers visible on the current account's LinkedIn profile analytics page.
   *
   * @param params - Optional maximum number of viewers to retrieve (1-300, default 20)
   * @returns Promise resolving to identified and anonymous profile viewers
   *
   * @see {@link https://linkedapi.io/sdks/retrieve-profile-viewers/ SDK Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-profile-viewers/ st.retrieveProfileViewers Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.retrieveProfileViewers.execute({ limit: 50 });
   * const result = await linkedapi.retrieveProfileViewers.result(workflow.workflowId);
   *
   * for (const viewer of result.data ?? []) {
   *   console.log(viewer.viewerType, viewer.viewedAgo);
   * }
   * ```
   */
  public readonly retrieveProfileViewers: RetrieveProfileViewers;

  /**
   * Accept an incoming connection, company-follow, or newsletter-subscription invitation.
   *
   * @param params - Invitation type and its matching target URL
   *
   * @see {@link https://linkedapi.io/docs/working-with-invitations/ Working with Invitations Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-accept-invitation/ st.acceptInvitation Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.acceptInvitation.execute({
   *   invitationType: "connect",
   *   personUrl: "https://www.linkedin.com/in/john-doe",
   * });
   *
   * await linkedapi.acceptInvitation.result(workflow.workflowId);
   * ```
   */
  public acceptInvitation: AcceptInvitation;

  /**
   * Ignore an incoming connection, company-follow, or newsletter-subscription invitation.
   *
   * @param params - Invitation type and its matching target URL
   *
   * @see {@link https://linkedapi.io/docs/working-with-invitations/ Working with Invitations Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-ignore-invitation/ st.ignoreInvitation Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.ignoreInvitation.execute({
   *   invitationType: "newsletterSubscribe",
   *   newsletterUrl: "https://www.linkedin.com/newsletters/example-1234567890/",
   * });
   *
   * await linkedapi.ignoreInvitation.result(workflow.workflowId);
   * ```
   */
  public ignoreInvitation: IgnoreInvitation;

  /**
   * Retrieve your LinkedIn connections with optional filtering.
   *
   * This method fetches a list of your LinkedIn connections. You can filter by various criteria
   * like name, position, location, industry, company, and school. When no filter is provided,
   * you can use the `since` parameter to retrieve only connections made on or after a specific date,
   * and each result will include a `connectedAt` timestamp.
   *
   * @param params - Parameters including optional filters, since date, and pagination options
   * @returns Promise resolving to an object containing an array of connections
   *
   * @see {@link https://linkedapi.io/docs/managing-existing-connections/ Managing Existing Connections Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-connections/ st.retrieveConnections Action Documentation}
   *
   * @example
   * ```typescript
   * // Retrieve connections with filter
   * const workflow = await linkedapi.retrieveConnections.execute({
   *   filter: {
   *     firstName: "John",
   *     industries: ["Software Development", "IT Services and IT Consulting"],
   *     locations: ["San Francisco Bay Area"],
   *     currentCompanies: ["Google", "Microsoft"]
   *   },
   *   limit: 50
   * });
   *
   * const result = await linkedapi.retrieveConnections.result(workflow.workflowId);
   * if (result.data) {
   *   console.log("Filtered connections:", result.data.length);
   * }
   * ```
   *
   * @example
   * ```typescript
   * // Retrieve recent connections using since parameter
   * const workflow = await linkedapi.retrieveConnections.execute({
   *   since: "2025-01-01",
   *   limit: 100
   * });
   *
   * const result = await linkedapi.retrieveConnections.result(workflow.workflowId);
   * if (result.data) {
   *   result.data.forEach(c => console.log(c.name, c.connectedAt));
   * }
   * ```
   */
  public retrieveConnections: RetrieveConnections;

  /**
   * Remove an existing connection from your LinkedIn network.
   *
   * This method removes a connection from your LinkedIn network. The person will no longer
   * be in your connections list and you will lose the connection relationship.
   *
   * @param params - Parameters including the person's URL
   * @returns Promise resolving to the removal action
   *
   * @see {@link https://linkedapi.io/docs/managing-existing-connections/ Managing Existing Connections Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-remove-connection/ st.removeConnection Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.removeConnection.execute({
   *   personUrl: "https://www.linkedin.com/in/john-doe"
   * });
   *
   * await linkedapi.removeConnection.result(workflow.workflowId);
   * console.log("Connection removed successfully");
   * ```
   */
  public removeConnection: RemoveConnection;

  /**
   * Endorse a skill by its exact name on a 1st-degree connection's profile.
   * Letter case and extra spaces are ignored. An existing endorsement is preserved.
   */
  public endorsePersonSkill: EndorsePersonSkill;

  /**
   * Endorse skills matching any RE2 pattern, or every skill when patterns are omitted.
   * Results contain only selected skills in profile order, with per-skill errors on each item.
   * Failures opening the profile or reading skills appear in the top-level errors with no data.
   */
  public endorsePersonSkills: EndorsePersonSkills;

  /**
   * Follow a person. Following sends no connection request. Following a person the account
   * already follows succeeds and changes nothing.
   */
  public followPerson: FollowPerson;

  /**
   * Unfollow a person. A connection, if there is one, stays. Unfollowing a person the account
   * does not follow succeeds and changes nothing.
   */
  public unfollowPerson: UnfollowPerson;

  /**
   * Follow a company page. Following a company the account already follows succeeds and changes
   * nothing.
   */
  public followCompany: FollowCompany;

  /**
   * Unfollow a company page. Unfollowing a company the account does not follow succeeds and
   * changes nothing.
   */
  public unfollowCompany: UnfollowCompany;

  /**
   * React to a LinkedIn post with an emoji reaction.
   *
   * This method adds a reaction (like, love, celebrate, support, funny, insightful) to a LinkedIn post.
   * You can only have one reaction per post, and adding a new reaction will replace any existing one.
   *
   * @param params - Parameters including the post URL and reaction type
   * @returns Promise resolving to the reaction action
   *
   * @see {@link https://linkedapi.io/docs/reacting-and-commenting/ Reacting and Commenting Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-react-to-post/ st.reactToPost Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.reactToPost.execute({
   *   postUrl: "https://www.linkedin.com/posts/john-doe_activity-123456789",
   *   type: "like"
   * });
   *
   * await linkedapi.reactToPost.result(workflow.workflowId);
   * console.log("Post reaction added successfully");
   * ```
   */
  public reactToPost: ReactToPost;

  /**
   * Comment on a LinkedIn post.
   *
   * This method adds a text comment to a LinkedIn post. The comment will be visible to other users
   * and can help increase engagement with the post.
   *
   * @param params - Parameters including the post URL and comment text
   * @returns Promise resolving to the comment action
   *
   * @see {@link https://linkedapi.io/docs/reacting-and-commenting/ Reacting and Commenting Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-comment-on-post/ st.commentOnPost Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.commentOnPost.execute({
   *   postUrl: "https://www.linkedin.com/posts/john-doe_activity-123456789",
   *   text: "Great insights! Thanks for sharing this valuable information."
   * });
   *
   * const { data } = await linkedapi.commentOnPost.result(workflow.workflowId);
   * console.log("Comment posted:", data?.commentUrn, data?.commentUrl);
   * ```
   */
  public commentOnPost: CommentOnPost;

  /**
   * React to a LinkedIn comment with an emoji reaction.
   *
   * This method adds a reaction (like, love, celebrate, support, funny, insightful) to a specific
   * comment, identified by its comment URL (as returned by `commentOnPost` / `fetchPost` comments).
   * The reaction type defaults to `like` when omitted.
   *
   * @param params - Parameters including the comment URL and optional reaction type
   * @returns Promise resolving to the reaction action
   *
   * @see {@link https://linkedapi.io/docs/reacting-and-commenting/ Reacting and Commenting Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-react-to-comment/ st.reactToComment Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.reactToComment.execute({
   *   commentUrl: "https://www.linkedin.com/feed/update/urn:li:activity:123/?dashCommentUrn=urn:li:fsd_comment:(456,urn:li:activity:123)",
   *   type: "like"
   * });
   *
   * await linkedapi.reactToComment.result(workflow.workflowId);
   * console.log("Comment reaction added successfully");
   * ```
   */
  public reactToComment: ReactToComment;

  /**
   * Reply to a LinkedIn comment.
   *
   * This method posts a text reply to a specific comment, identified by its comment URL. It returns
   * the created reply's `commentUrn` and `commentUrl` so it can be tracked or acted on afterwards.
   *
   * @param params - Parameters including the comment URL and reply text
   * @returns Promise resolving to the created reply's URN and URL
   *
   * @see {@link https://linkedapi.io/docs/reacting-and-commenting/ Reacting and Commenting Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-reply-to-comment/ st.replyToComment Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.replyToComment.execute({
   *   commentUrl: "https://www.linkedin.com/feed/update/urn:li:activity:123/?dashCommentUrn=urn:li:fsd_comment:(456,urn:li:activity:123)",
   *   text: "Totally agree — thanks for adding this!"
   * });
   *
   * const { data } = await linkedapi.replyToComment.result(workflow.workflowId);
   * console.log("Reply posted:", data?.commentUrn, data?.commentUrl);
   * ```
   */
  public replyToComment: ReplyToComment;

  /**
   * Create a LinkedIn post on your personal profile or a company page.
   *
   * This method creates a new post on LinkedIn. Posts can include text (up to 3,000 characters),
   * mentions of people and companies, and optional media attachments (images, videos, or
   * documents). For company posts, you must have admin access to the company page.
   *
   * Each mention binds a `@[key]` placeholder in the text to one entity. `name` is required even
   * when an identifier is given, because LinkedIn resolves a mention through its own name
   * suggestions; the identifier only decides which of the offered namesakes is taken.
   *
   * @param params - Parameters including post text, optional mentions, attachments, and company URL
   * @returns Promise resolving to the created post's URL and URN
   *
   * @see {@link https://linkedapi.io/docs/action-st-create-post/ st.createPost Action Documentation}
   *
   * @example
   * ```typescript
   * // Create a simple text post
   * const workflow = await linkedapi.createPost.execute({
   *   text: "Excited to share our latest product updates!\n\n#innovation"
   * });
   *
   * const result = await linkedapi.createPost.result(workflow.workflowId);
   * if (result.data) {
   *   console.log("Post created:", result.data.postUrl);
   * }
   * ```
   *
   * @example
   * ```typescript
   * // Create a post with image attachments
   * const workflow = await linkedapi.createPost.execute({
   *   text: "Check out these amazing photos from our team event!",
   *   attachments: [
   *     { url: "https://example.com/photo1.jpg", type: "image" },
   *     { url: "https://example.com/photo2.jpg", type: "image" }
   *   ]
   * });
   *
   * const result = await linkedapi.createPost.result(workflow.workflowId);
   * console.log("Post with images created:", result.data?.postUrl);
   * ```
   *
   * @example
   * ```typescript
   * // Create a company page post with a document
   * const workflow = await linkedapi.createPost.execute({
   *   text: "Download our latest whitepaper on AI trends",
   *   companyUrl: "https://www.linkedin.com/company/acme-corp",
   *   attachments: [
   *     { url: "https://example.com/whitepaper.pdf", type: "document", name: "AI Trends 2025" }
   *   ]
   * });
   *
   * const result = await linkedapi.createPost.result(workflow.workflowId);
   * console.log("Company post created:", result.data?.postUrl);
   * ```
   */
  public createPost: CreatePost;

  /**
   * Repost a LinkedIn post, either as is or with your own commentary.
   *
   * Without `text` the post is reposted as is. With `text` your commentary (up to 3,000 characters,
   * with optional mentions) is published above it. The post is addressed by `postUrl` or `postUrn`;
   * provide one of the two.
   *
   * The returned identifiers belong to the repost itself, which is a post of your own account, not
   * to the post that was reshared. Reposting the same post twice from the same account fails with
   * `alreadyReposted`.
   *
   * @param params - Parameters including the post target and optional commentary with mentions
   * @returns Promise resolving to the repost's own URL and URN
   *
   * @see {@link https://linkedapi.io/docs/action-st-create-repost/ st.createRepost Action Documentation}
   *
   * @example
   * ```typescript
   * // Repost as is
   * const workflow = await linkedapi.createRepost.execute({
   *   postUrl: "https://www.linkedin.com/posts/username_activity-id"
   * });
   *
   * const result = await linkedapi.createRepost.result(workflow.workflowId);
   * console.log("Repost created:", result.data?.postUrl);
   * ```
   *
   * @example
   * ```typescript
   * // Repost with commentary, addressing the post by URN
   * const workflow = await linkedapi.createRepost.execute({
   *   postUrn: "urn:li:activity:1234567890123456789",
   *   text: "Worth reading, especially the part on onboarding by @[author]!",
   *   mentions: [
   *     { key: "author", name: "Example Person", urn: "urn:li:member:123456789" }
   *   ]
   * });
   *
   * const result = await linkedapi.createRepost.result(workflow.workflowId);
   * console.log("Repost created:", result.data?.postUrn);
   * ```
   */
  public createRepost: CreateRepost;

  /**
   * Retrieve your LinkedIn Social Selling Index (SSI) score.
   *
   * This method fetches your current SSI score and rankings. The SSI score measures your social selling
   * performance across four key areas: establishing professional brand, finding right people,
   * engaging with insights, and building strong relationships.
   *
   * @returns Promise resolving to an object containing SSI data
   *
   * @see {@link https://linkedapi.io/docs/retrieving-ssi-and-performance/ Retrieving SSI and Performance Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-ssi/ st.retrieveSSI Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.retrieveSSI.execute();
   *
   * const result = await linkedapi.retrieveSSI.result(workflow.workflowId);
   * if (result.data) {
   *   console.log("SSI Score:", result.data.ssi);
   *   console.log("Industry Ranking:", result.data.industryTop);
   *   console.log("Network Ranking:", result.data.networkTop);
   * }
   * ```
   */
  public retrieveSSI: RetrieveSSI;

  /**
   * Retrieve your LinkedIn performance and analytics data.
   *
   * This method fetches your LinkedIn performance metrics including profile views,
   * search appearances, post impressions, and other engagement statistics.
   *
   * @returns Promise resolving to an object containing performance data
   *
   * @see {@link https://linkedapi.io/docs/retrieving-ssi-and-performance/ Retrieving SSI and Performance Documentation}
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-performance/ st.retrievePerformance Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.retrievePerformance.execute();
   *
   * const result = await linkedapi.retrievePerformance.result(workflow.workflowId);
   * if (result.data) {
   *   console.log("Profile views:", result.data.profileViews);
   *   console.log("Search appearances:", result.data.searchAppearances);
   *   console.log("Post impressions:", result.data.postImpressions);
   * }
   * ```
   */
  public retrievePerformance: RetrievePerformance;

  /**
   * Change the first name, last name, additional name or headline on your own LinkedIn profile.
   *
   * Every field is optional: what you pass changes, and what you leave out keeps its current value.
   * LinkedIn saves the intro as one form, so the intro fields you do not change are submitted again
   * with the values they hold. Limits: 50 characters per name, 220 for the headline; an over-length
   * value returns invalidProfileValue and nothing is saved.
   *
   * @param params - The intro fields to change
   * @returns Promise resolving to the fields that changed, with the values LinkedIn saved, and any differences from the request
   *
   * @see {@link https://linkedapi.io/docs/action-st-update-profile-intro/ st.updateProfileIntro Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.updateProfileIntro.execute({
   *   headline: "Head of Growth at Example Company",
   * });
   *
   * const result = await linkedapi.updateProfileIntro.result(workflow.workflowId);
   * if (result.data) {
   *   console.log("Changed:", result.data.changed);
   * }
   * ```
   */
  public updateProfileIntro: UpdateProfileIntro;

  /**
   * Replace the About section of your own LinkedIn profile.
   *
   * LinkedIn saves the About text together with the skills listed in the About section, so those
   * skills are submitted again, unchanged. Limit: 2,600 characters; a longer text returns
   * invalidProfileValue and nothing is saved.
   *
   * @param params - The new About text
   * @returns Promise resolving to the text LinkedIn saved and any difference from the request
   *
   * @see {@link https://linkedapi.io/docs/action-st-update-profile-about/ st.updateProfileAbout Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.updateProfileAbout.execute({
   *   about: "I help B2B teams turn LinkedIn conversations into pipeline.",
   * });
   *
   * const result = await linkedapi.updateProfileAbout.result(workflow.workflowId);
   * if (result.data) {
   *   console.log("Changed:", result.data.changed);
   * }
   * ```
   */
  public updateProfileAbout: UpdateProfileAbout;

  /**
   * Retrieve posts from the current account's personalized LinkedIn home feed.
   *
   * @param params - Optional maximum number of posts to retrieve (1-100, default 20)
   * @returns Promise resolving to home-feed posts and their localized feed context
   *
   * @see {@link https://linkedapi.io/docs/action-st-retrieve-feed/ st.retrieveFeed Action Documentation}
   *
   * @example
   * ```typescript
   * const workflow = await linkedapi.retrieveFeed.execute({ limit: 20 });
   * const result = await linkedapi.retrieveFeed.result(workflow.workflowId);
   *
   * for (const post of result.data ?? []) {
   *   console.log(post.url, post.feedContext);
   * }
   * ```
   */
  public readonly retrieveFeed: RetrieveFeed;

  /** Retrieve saved posts, newest saved first. Limit: 1–100, default 20. */
  public readonly retrieveSavedPosts: RetrieveSavedPosts;

  /** Save a post by URL or URN. Already saved posts remain saved. */
  public readonly savePost: SavePost;

  /** Unsave a post by URL or URN. Already unsaved posts remain unsaved. */
  public readonly unsavePost: UnsavePost;

  /**
   * Retrieve basic information about the LinkedIn account associated with the current API tokens.
   *
   * This method validates the tokens and returns the account name and LinkedIn profile URL.
   * Use this to verify credentials or display account information.
   *
   * @returns Promise resolving to account info (name and url)
   *
   * @example
   * ```typescript
   * const accountInfo = await linkedapi.getAccountInfo();
   * console.log("Account:", accountInfo.data?.name);
   * console.log("URL:", accountInfo.data?.url);
   * ```
   */
  public async getAccountInfo(): Promise<TMappedResponse<TAccountInfo>> {
    const response = await this.httpClient.get<TAccountInfo>('/account');
    if (response.success && response.result) {
      return {
        data: response.result,
        errors: [],
      };
    }
    throw new LinkedApiError(
      response.error?.type as TLinkedApiErrorType,
      response.error?.message ?? '',
    );
  }

  /**
   * Retrieve Linked API usage statistics for a specific time period.
   *
   * This method fetches statistics about all actions executed during the specified period.
   * Use this information to monitor your LinkedIn automation usage and stay within limits.
   * The difference between start and end timestamps must not exceed 30 days.
   *
   * @param params - Parameters including start and end timestamps (ISO format)
   * @returns Promise resolving to API usage statistics response
   *
   * @see {@link https://linkedapi.io/docs/api-usage-statistics/ API Usage Statistics Documentation}
   *
   * @example
   * ```typescript
   * // Get usage statistics for the last 7 days
   * const endDate = new Date();
   * const startDate = new Date(endDate.getTime() - 7 * 24 * 60 * 60 * 1000);
   *
   * const statsResponse = await linkedapi.getApiUsageStats({
   *   start: startDate.toISOString(),
   *   end: endDate.toISOString()
   * });
   *
   * if (statsResponse.success) {
   *   console.log("Total actions executed:", statsResponse.result?.length);
   *
   *   statsResponse.result?.forEach(action => {
   *     console.log(`${action.actionType}: ${action.success ? 'SUCCESS' : 'FAILED'} at ${action.time}`);
   *   });
   * } else {
   *   console.error("Failed to retrieve stats:", statsResponse.error?.message);
   * }
   * ```
   */
  public async getApiUsage(params: TApiUsageParams): Promise<TMappedResponse<TApiUsageAction[]>> {
    const queryParams = new URLSearchParams({
      start: params.start,
      end: params.end,
    });

    const response = await this.httpClient.get<TApiUsageAction[]>(
      `/stats/actions?${queryParams.toString()}`,
    );

    if (response.success && response.result) {
      return {
        data: response.result,
        errors: [],
      };
    }
    throw new LinkedApiError(
      response.error?.type as TLinkedApiErrorType,
      response.error?.message ?? '',
    );
  }

  private mapSignalResponse<T>(response: TLinkedApiResponse<T>): TMappedResponse<T> {
    if (response.success && response.result) {
      return {
        data: response.result,
        errors: [],
      };
    }
    throw new LinkedApiError(
      response.error?.type as TLinkedApiErrorType,
      response.error?.message ?? '',
    );
  }
}

// Signal ids are opaque (`sigsub-…`), so they are encoded rather than validated.
function buildSignalPath(signalId: string): string {
  return `/signals/${encodeURIComponent(signalId)}`;
}

export default LinkedApi;

export { LinkedApi, Operation as PredefinedOperation };
export { LinkedApiAdmin } from './admin';
export { getChangelog } from './changelog/get-changelog';

export type {
  TLinkedApiConfig,
  TLinkedApiResponse,
  TWorkflowDefinition,
  TWorkflowResponse,
  TMappedResponse,
};

export * from './types';
export * from './operations';
export * from './core/operation';
export * from './webhooks';
