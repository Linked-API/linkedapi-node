import type { TPostAuthor } from './post';

export interface TSavedPost {
  url: string;
  time: string;
  activityUrn: string;
  author: TPostAuthor | null;
  text: string | null;
}
