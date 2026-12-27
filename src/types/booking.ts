import type { Venue } from '@/types/venue';
import type { BaseProfile } from '@/types/baseProfile';

export interface Booking {
  id: string;
  dateFrom: string;
  dateTo: string;
  guests: number;
  created: string;
  updated: string;
  venue?: Venue;
  customer?: BaseProfile;
}
