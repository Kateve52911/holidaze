import type { Booking } from '@/types/booking';
import type { Venue } from '@/types/venue';

function clashes(
  booking: Booking,
  wantedStart: Date,
  wantedEnd: Date,
): boolean {
  const bookingStart = new Date(booking.dateFrom);
  const bookingEnd = new Date(booking.dateTo);
  return wantedStart < bookingEnd && wantedEnd > bookingStart;
}

export function filterVenues(
  venues: Venue[],
  guests?: number,
  checkIn?: string,
  checkOut?: string,
): Venue[] {
  const wantedStart = checkIn ? new Date(checkIn) : undefined;
  const wantedEnd = checkOut ? new Date(checkOut) : undefined;

  return venues.filter((venue) => {
    const fitsGuests = guests ? venue.maxGuests >= guests : true;
    const bookings = venue.bookings ?? [];
    const isFree =
      wantedStart && wantedEnd
        ? !bookings.some((booking) => clashes(booking, wantedStart, wantedEnd))
        : true;
    return fitsGuests && isFree;
  });
}
