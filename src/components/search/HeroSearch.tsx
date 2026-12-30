import { Button } from '@/components/ui/button';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group';
import { MapPin, UsersRound } from 'lucide-react';
import DateRangePicker from '../forms/DateRangePicker';
import type { DateRange } from 'react-day-picker';
import { useState, type SubmitEvent } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { toIsoDateString } from '@/utils/date/date.ts';

export default function HeroSearch() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [search, setSearch] = useState('');
  const [guests, setGuests] = useState('1');

  const navigate = useNavigate();

  function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = search.trim() || undefined;
    const guestsCount = Number(guests) || undefined;
    const checkIn = dateRange?.from
      ? toIsoDateString(dateRange.from)
      : undefined;
    const checkOut = dateRange?.to ? toIsoDateString(dateRange.to) : undefined;

    void navigate({
      to: '/venues',
      search: { q, guests: guestsCount, checkIn, checkOut },
    });
  }

  return (
    <form onSubmit={onSubmit}>
      <FieldGroup className="grid grid-cols-1 lg:grid-cols-4 gap-2 bg-white rounded-md max-w-3xl mx-auto w-full p-2">
        <Field>
          <FieldLabel className="sr-only" htmlFor="search-location">
            Location
          </FieldLabel>
          <InputGroup className="border-0 flex">
            <InputGroupAddon>
              <MapPin />
            </InputGroupAddon>
            <InputGroupInput
              id="search-location"
              type="text"
              value={search}
              placeholder="Location"
              onChange={(event) => setSearch(event.target.value)}
            />
          </InputGroup>
        </Field>
        <Field>
          <FieldLabel className="sr-only" htmlFor="search-guests">
            Guests
          </FieldLabel>
          <InputGroup className="border-0 flex">
            <InputGroupAddon>
              <UsersRound />
            </InputGroupAddon>
            <InputGroupInput
              id="search-guests"
              type="number"
              min="1"
              placeholder="Guests"
              value={guests}
              onChange={(event) => setGuests(event.target.value)}
            />
          </InputGroup>
        </Field>
        <Field>
          <FieldLabel className="sr-only" htmlFor="search-dates">
            Dates
          </FieldLabel>
          <DateRangePicker
            value={dateRange}
            onChange={setDateRange}
            id="search-dates"
          />
        </Field>
        <Button type="submit">Search</Button>
      </FieldGroup>
    </form>
  );
}
