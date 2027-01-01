import { z } from 'zod';

export function createBookingSchema(maxGuests: number) {
  return z.object({
    dateRange: z.object(
      {
        from: z.date({ error: 'Choose a check-in date' }),
        to: z.date({ error: 'Choose a check-out date' }),
      },
      { error: 'Choose your dates' },
    ),
    guests: z
      .number({ error: 'Enter the number of guests' })
      .min(1, 'At least 1 guest')
      .max(maxGuests, `This venue fits up to ${maxGuests} guests`),
  });
}

export type BookingFormData = z.infer<ReturnType<typeof createBookingSchema>>;
