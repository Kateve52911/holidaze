export interface CreateBookingRequest {
  dateFrom: string;
  dateTo: string;
  guests: number;
  venueId: string;
}
