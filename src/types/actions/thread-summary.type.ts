export interface TThreadSummary {
  threadId: string;
  name: string;
  lastMessageAt: string;
  hashedUrl: string | null;
  urn: string | null;
  headline: string | null;
  lastMessagePreview: string | null;
}
