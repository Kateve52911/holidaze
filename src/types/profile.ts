import type { Venue } from '@/types/venue';
import type { Booking } from '@/types/booking';
import type { BaseProfile } from '@/types/baseProfile';

export interface Profile extends BaseProfile {
  venueManager?: boolean;
  venues?: Venue[];
  bookings?: Booking[];
  _count?: {
    venues: number;
    bookings: number;
  };
}
