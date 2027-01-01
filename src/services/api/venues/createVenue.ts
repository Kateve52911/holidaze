import type { Venue } from '@/types/venue';
import { apiRequest } from '@/services/api/apiRequest';
import type { CreateVenueRequest } from '@/services/api/venues/venues.types';
import { BASE_URL, VENUES } from '@/config/constants';

export async function createVenue(
  venueRequest: CreateVenueRequest,
): Promise<Venue> {
  const response = await apiRequest<Venue>(`${BASE_URL}${VENUES}`, {
    method: 'POST',
    body: JSON.stringify(venueRequest),
  });
  return response.data;
}
