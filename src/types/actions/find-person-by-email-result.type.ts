export interface TFindPersonByEmailResult {
  personUrl: string | null;
  providerStatus: 'found' | 'notFound' | 'insufficientCredits' | 'unavailable';
}
