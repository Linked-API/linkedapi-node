import type { TLimitParams } from '../params';

export interface TRetrieveThreadsParams extends TLimitParams {
  /** Maximum age of the last activity: positive integer with h, d, w or mo. Above three weeks, use months. */
  newerThan?: string;
}
