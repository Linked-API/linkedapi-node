export type TEmailProviderStatus =
  | 'notRequested'
  | 'noName'
  | 'noCompanyDomain'
  | 'companyPageLimitReached'
  | 'insufficientCredits'
  | 'found'
  | 'notFound'
  | 'unavailable';
