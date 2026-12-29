import { createFileRoute } from '@tanstack/react-router';
import VenueGrid from '@/components/venues/VenueGrid';
import { useQuery } from '@tanstack/react-query';
import { fetchAllVenues } from '@/services/api/venues/fetchAllVenues';
import { HouseHeart } from 'lucide-react';

export const Route = createFileRoute('/venues/')({
  component: RouteComponent,
});

function RouteComponent() {
  const {
    data: response,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['venues'],
    queryFn: fetchAllVenues,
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
