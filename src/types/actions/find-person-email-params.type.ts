import type { TBaseActionParams } from '../params';

import type { TFindPersonEmailSource } from './find-person-email-source.type';

export interface TFindPersonEmailParams extends TBaseActionParams {
  personUrl: string;
  source?: TFindPersonEmailSource;
  requireWorkEmail?: boolean;
}
