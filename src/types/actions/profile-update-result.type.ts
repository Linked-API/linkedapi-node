import type { TProfileUpdateDifference } from './profile-update-difference.type';

export interface TProfileUpdateResult {
  changed: {
    firstName?: string;
    lastName?: string;
    additionalName?: string;
    headline?: string;
    about?: string;
  };
  differences: TProfileUpdateDifference[];
}
