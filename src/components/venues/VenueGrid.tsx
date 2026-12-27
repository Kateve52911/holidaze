import { fetchVenues } from '@/services/api/venues/fetchVenues';
//import {useNavigate, useSearch} from "@tanstack/react-router";
import { useQuery } from '@tanstack/react-query';
import VenueCard from './VenueCard';

export default function VenueGrid() {
  const {
    data: response,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['venues'],
    queryFn: fetchVenues,
  });

  //const { filter, page } = useSearch({ from: '/' });
  // const navigate = useNavigate({ from: '/' });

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
    <div className="grid grid-cols-1 md:grid-cols-3  gap-8">
      {response.data.map((venue) => (
        <VenueCard key={venue.id} venue={venue} />
      ))}
    </div>
  );
}
