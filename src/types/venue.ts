import type { Media } from '@/types/media';
import type { Booking } from '@/types/booking.ts';
import type { BaseProfile } from '@/types/baseProfile';

export interface Venue {
  id: string;
  name: string;
  description: string;
  media: Media[];
  price: number;
  maxGuests: number;
  rating: number;
  created: string;
  updated: string;
  meta: {
    wifi: boolean;
    parking: boolean;
    breakfast: boolean;
    pets: boolean;
  };
  location: {
    address: string | null;
    city: string | null;
    zip: string | null;
    country: string | null;
    continent: string | null;
    lat: number | null;
    lng: number | null;
  };
  bookings?: Booking[];
  owner?: BaseProfile;
}
