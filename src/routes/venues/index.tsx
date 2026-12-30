import { createFileRoute } from '@tanstack/react-router';
import VenueGrid from '@/components/venues/VenueGrid';
import { useQuery } from '@tanstack/react-query';
import { HouseHeart } from 'lucide-react';
import { fetchVenues } from '@/services/api/venues/fetchVenues';

export const Route = createFileRoute('/venues/')({
  component: Venues,
  validateSearch: (searchParams) => {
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
  const { q } = Route.useSearch();
  const {
    data: response,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['venues', q],
    queryFn: () => fetchVenues(q),
  });

  if (isLoading) {
    return 'Loading venues';
  }

  if (error) {
    return <p>{error.message}</p>;
  }

  if (!response) {
    return <p className="text-center text-2xl">No data available</p>;
  }

  return (
    <div>
      <div className="flex flex-col items-center gap-x-2 text-primary">
        <HouseHeart size={45} aria-hidden="true" />
        <h1>Slow down and stay awhile</h1>
      </div>
      <VenueGrid venues={response.data} />
    </div>
  );
}
