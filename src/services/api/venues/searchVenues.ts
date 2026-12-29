import { BASE_URL, VENUES } from '@/config/constants';
import type { ApiResponse } from '@/types/api';
import type { Venue } from '@/types/venue';
import { apiRequest } from '@/services/api/apiRequest';

export function searchVenues(query: string): Promise<ApiResponse<Venue[]>> {
  const url = `${BASE_URL}${VENUES}/search?q=${encodeURIComponent(query)}&_bookings=true&_owner=true`;
  return apiRequest<Venue[]>(url);
}
