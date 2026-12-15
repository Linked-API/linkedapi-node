import type { TBaseActionParams } from '../params';

import type { TPostTargetParams } from './post';

export interface TSavePostParams extends TBaseActionParams, TPostTargetParams {}
