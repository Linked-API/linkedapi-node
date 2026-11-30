import type { TBaseActionParams } from '../params';

export interface TFindPersonByEmailParams extends TBaseActionParams {
  email: string;
}
