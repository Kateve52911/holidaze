import VenueCard from './VenueCard';
import type { Venue } from '@/types/venue';

interface VenueGridProps {
  venues: Venue[];
}

export default function VenueGrid({ venues }: VenueGridProps) {
  if (venues.length === 0) {
    return <p className="text-lg">No venues found</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {venues.map((venue) => (
        <VenueCard key={venue.id} venue={venue} />
      ))}
    </div>
  );
}
