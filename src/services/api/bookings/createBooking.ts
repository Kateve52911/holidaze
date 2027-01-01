import { apiRequest } from '@/services/api/apiRequest';
import { BASE_URL, BOOKINGS } from '@/config/constants';
import type { Booking } from '@/types/booking';
import type { CreateBookingRequest } from '@/services/api/bookings/bookings.types';

export async function createBooking(
  bookingRequest: CreateBookingRequest,
): Promise<Booking> {
  const response = await apiRequest<Booking>(`${BASE_URL}${BOOKINGS}`, {
    method: 'POST',
    body: JSON.stringify(bookingRequest),
  });
  return response.data;
}
