import { apiRequest } from '@/services/api/apiRequest';
import { BASE_URL, VENUES } from '@/config/constants';

export async function deleteVenue(venueId: string): Promise<void> {
  await apiRequest<void>(`${BASE_URL}${VENUES}/${venueId}`, {
    method: 'DELETE',
  });
}
