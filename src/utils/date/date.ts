import type { Booking } from '@/types/booking.ts';
import type { DateRange } from 'react-day-picker';

export function toIsoDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export function countNights(dateFrom: Date, dateTo: Date): number {
  return Math.round(
    (dateTo.getTime() - dateFrom.getTime()) / (1000 * 60 * 60 * 24),
  );
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

export function bookingsToDateRanges(bookings: Booking[]): DateRange[] {
  return bookings.map((booking) => {
    return {
      from: new Date(booking.dateFrom),
      to: new Date(booking.dateTo),
    };
  });
}
