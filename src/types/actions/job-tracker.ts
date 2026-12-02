import { TBaseActionParams } from '../params';

/** The stages of the LinkedIn job tracker, as `retrieveTrackedJobs` reads them. */
export const JOB_STAGE = {
  saved: 'saved',
  draft: 'draft',
  clickedApply: 'clickedApply',
  applied: 'applied',
  interview: 'interview',
  archived: 'archived',
} as const;
export type TJobStage = (typeof JOB_STAGE)[keyof typeof JOB_STAGE];

/**
 * The stages a job can be moved to. `draft` and `clickedApply` are not here: LinkedIn puts a job
 * in them itself and offers no control that moves one there, and `inProgress` is the stage its
 * own dialog offers for both.
 */
export const JOB_STAGE_TARGET = {
  saved: 'saved',
  inProgress: 'inProgress',
  applied: 'applied',
  interview: 'interview',
} as const;
export type TJobStageTarget = (typeof JOB_STAGE_TARGET)[keyof typeof JOB_STAGE_TARGET];

export interface TTrackedJob {
  jobId: string;
  urn: string | null;
  jobUrl: string;
  title: string;
  companyName: string | null;
  location: string | null;
  workplaceType: string | null;
  postedDate: string | null;
  /**
   * How long ago the job first reached `applied` or a stage beyond it — not when anyone marked it
   * applied, and never proof that an application was sent. It survives every later stage, including
   * archiving and a return to `saved`, and is lost when the job leaves the tracker.
   */
  markedAppliedDate: string | null;
}

export interface TRetrieveTrackedJobsParams extends TBaseActionParams {
  stage: TJobStage;
  /** 1 to 100; 10 by default. */
  limit?: number;
}

export interface TSaveJobParams extends TBaseActionParams {
  jobUrl: string;
}

export interface TUnsaveJobParams extends TBaseActionParams {
  jobUrl: string;
}

export interface TSetJobStageParams extends TBaseActionParams {
  jobUrl: string;
  stage: TJobStageTarget;
  /**
   * The stage the job is in now. It is searched first and the other stages are still searched
   * after it, so a wrong value costs time rather than failing the call.
   */
  currentStage?: TJobStage;
}

export interface TArchiveJobParams extends TBaseActionParams {
  jobUrl: string;
  /**
   * The stage the job is in now. It is searched first and the other stages are still searched
   * after it, so a wrong value costs time rather than failing the call.
   */
  currentStage?: TJobStage;
}

export interface TUnarchiveJobParams extends TBaseActionParams {
  jobUrl: string;
  /** The stage to take the job out of `archived` into. */
  stage: TJobStageTarget;
}

export interface TDeleteTrackedJobParams extends TBaseActionParams {
  jobUrl: string;
  /**
   * The stage the job is in now. It is searched first and the other stages are still searched
   * after it, so a wrong value costs time rather than failing the call.
   */
  currentStage?: TJobStage;
}
