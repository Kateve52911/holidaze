import { BASE_URL, VENUES } from '@/config/constants';
import type { Venue } from '@/types/venue';
import { apiRequest } from '@/services/api/apiRequest';

export async function fetchVenueById(venueId: string): Promise<Venue> {
  const response = await apiRequest<Venue>(
    `${BASE_URL}${VENUES}/${venueId}?_owner=true&_bookings=true`,
  );
  return response.data;
}
