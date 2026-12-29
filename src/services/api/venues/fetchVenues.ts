import { searchVenues } from '@/services/api/venues/searchVenues';
import { fetchAllVenues } from '@/services/api/venues/fetchAllVenues';
import type { ApiResponse } from '@/types/api';
import type { Venue } from '@/types/venue';

export function fetchVenues(query: string = ''): Promise<ApiResponse<Venue[]>> {
  const searchText = query.trim();
  if (searchText === '') {
    return fetchAllVenues();
  }

  return searchVenues(searchText);
}
