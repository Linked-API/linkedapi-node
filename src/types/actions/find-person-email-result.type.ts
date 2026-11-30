import type { TEmailProviderStatus } from './email-provider-status.type';
import type { TPersonEmail } from './person-email.type';

export interface TFindPersonEmailResult {
  emails: TPersonEmail[];
  providerStatus: TEmailProviderStatus;
}
