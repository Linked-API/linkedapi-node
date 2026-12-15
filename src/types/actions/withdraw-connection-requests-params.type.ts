import type { TBaseActionParams } from '../params';

export interface TWithdrawConnectionRequestsParams extends TBaseActionParams {
  /** Minimum age: positive integer with h, d, w or mo. Above three weeks, use months. */
  olderThan?: string;
  /** Maximum requests to withdraw (1–50, default 20). */
  limit?: number;
}
