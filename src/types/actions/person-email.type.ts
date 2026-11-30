export interface TPersonEmail {
  address: string;
  source: 'contactInfo' | 'provider';
  type: 'work' | 'personal' | 'unknown';
  status?: 'valid' | 'probable';
}
