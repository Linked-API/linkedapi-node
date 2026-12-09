import type { TBaseActionParams } from '../params';

export interface TUpdateProfileIntroParams extends TBaseActionParams {
  firstName?: string;
  lastName?: string;
  additionalName?: string;
  headline?: string;
}
