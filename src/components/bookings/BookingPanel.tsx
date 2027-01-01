import type { Venue } from '@/types/venue';
import {
  createBookingSchema,
  type BookingFormData,
} from '@/schemas/booking.schema';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Calendar } from '@/components/ui/calendar';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  bookingsToDateRanges,
  countNights,
  formatDate,
  toIsoDateString,
} from '@/utils/date/date';
import { Bed, CalendarRange } from 'lucide-react';
import { useAuth } from '@/auth/useAuth';
import { Link, useNavigate } from '@tanstack/react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createBooking } from '@/services/api/bookings/createBooking';
import { toast } from 'sonner';
import type { CreateBookingRequest } from '@/services/api/bookings/bookings.types';

interface BookingPanelProps {
  venue: Venue;
}

export default function BookingPanel({ venue }: BookingPanelProps) {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormData>({
    defaultValues: { dateRange: undefined, guests: 1 },
    resolver: zodResolver(createBookingSchema(venue.maxGuests)),
  });
  const mutation = useMutation({
    mutationFn: createBooking,
    onSuccess: () => {
      toast.success(`Booking was created successfully!`);
      void queryClient.invalidateQueries({ queryKey: ['venue', venue.id] });
      void queryClient.invalidateQueries({ queryKey: ['venues'] });
      void navigate({ to: '/profile' });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const selectedRange = useWatch({
    control,
    name: 'dateRange',
  });

  const nights =
    selectedRange?.from && selectedRange?.to
      ? countNights(selectedRange.from, selectedRange.to)
      : 0;

  const totalPrice = nights * venue.price;

  const dateError =
    errors.dateRange?.message ??
    errors.dateRange?.to?.message ??
    errors.dateRange?.from?.message;

  const bookedRanges = bookingsToDateRanges(venue.bookings ?? []);

  const onSubmit = (data: BookingFormData) => {
    const bookingRequest: CreateBookingRequest = {
      dateFrom: toIsoDateString(data.dateRange.from),
      dateTo: toIsoDateString(data.dateRange.to),
      guests: data.guests,
      venueId: venue.id,
    };
    mutation.mutate(bookingRequest);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <h2>Availability</h2>
      <form
        className="bg-secondary p-8 rounded-md"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Controller
          name="dateRange"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <div className="flex justify-center">
                <Calendar
                  mode="range"
                  selected={field.value}
                  onSelect={field.onChange}
                  disabled={[{ before: new Date() }, ...bookedRanges]}
                  excludeDisabled
                  className="bg-white rounded-lg border"
                />
              </div>
              <FieldError>{dateError}</FieldError>
            </Field>
          )}
        />
        {selectedRange?.from && selectedRange?.to && (
          <div className="flex flex-col gap-2">
            <h3>Booking summary:</h3>
            <p className="flex gap-2">
              <CalendarRange aria-hidden="true" />
              Dates: {formatDate(selectedRange.from)} -{' '}
              {formatDate(selectedRange.to)}
            </p>
            <p className="flex gap-2">
              <Bed aria-hidden="true" /> Nights: {nights}
            </p>
          </div>
        )}
        <Controller
          name="guests"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel className="pt-4" htmlFor="booking-guests">
                Number of guests:
              </FieldLabel>
              <Input
                {...field}
                value={Number.isNaN(field.value) ? '' : field.value}
                type="number"
                min={1}
                max={venue.maxGuests}
                onChange={(event) => field.onChange(event.target.valueAsNumber)}
                id="booking-guests"
                className="max-w-3xs"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        {nights > 0 && (
          <div className="mt-4">
            <p>
              <span className="font-bold">Total price: </span>
              {totalPrice}kr
            </p>
          </div>
        )}
        {isLoggedIn ? (
          <Button
            type="submit"
            className="w-full my-4"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? 'Booking…' : 'Book now'}
          </Button>
        ) : (
          <Button className="w-full my-4" render={<Link to="/login" />}>
            Sign in to book
          </Button>
        )}
      </form>
    </div>
  );
}
