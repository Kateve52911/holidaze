import { BASE_URL, VENUES } from '@/config/constants';
import { apiRequest } from '@/services/api/apiRequest';
import type { ApiResponse } from '@/types/api';
import type { Venue } from '@/types/venue';

export function fetchAllVenues(): Promise<ApiResponse<Venue[]>> {
  const url = `${BASE_URL}${VENUES}?_bookings=true&_owner=true&sort=created&sortOrder=desc`;
  return apiRequest<Venue[]>(url, {});
}
