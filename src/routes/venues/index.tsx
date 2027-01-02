import { createFileRoute } from '@tanstack/react-router';
import VenueGrid from '@/components/venues/VenueGrid';
import { useQuery } from '@tanstack/react-query';
import { HouseHeart } from 'lucide-react';
import { fetchVenues } from '@/services/api/venues/fetchVenues';
import { filterVenues } from '@/utils/venues/filterVenues';
import { SkeletonVenueCard } from '@/components/venues/SkeletonVenueCard.tsx';
import ErrorMessage from '@/components/feedback/ErrorMessage';

interface VenuePageSearchValues {
  q?: string;
  guests?: number;
  checkIn?: string;
  checkOut?: string;
}

export const Route = createFileRoute('/venues/')({
  component: Venues,
  validateSearch: (searchParams): VenuePageSearchValues => {
    return {
      q: searchParams.q ? String(searchParams.q) : undefined,
      guests: searchParams.guests ? Number(searchParams.guests) : undefined,
      checkIn: searchParams.checkIn ? String(searchParams.checkIn) : undefined,
      checkOut: searchParams.checkOut
        ? String(searchParams.checkOut)
        : undefined,
    };
  },
});

function Venues() {
  const { q, guests, checkIn, checkOut } = Route.useSearch();
  const {
    data: response,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['venues', q],
    queryFn: () => fetchVenues(q),
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8" role="status">
        <span className="sr-only">Loading venues…</span>
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonVenueCard key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return <ErrorMessage error={error} />;
  }

  if (!response) {
    return <p className="text-center text-2xl">No data available</p>;
  }

  const venues = filterVenues(response.data, guests, checkIn, checkOut);

  return (
    <div>
      <div className="flex flex-col items-center gap-x-2 text-primary">
        <HouseHeart size={45} aria-hidden="true" />
        <h1>Slow down and stay awhile</h1>
      </div>
      <VenueGrid venues={venues} />
    </div>
  );
}
