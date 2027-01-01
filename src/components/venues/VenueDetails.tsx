import type { Venue } from '@/types/venue';
import VenueDetailsMain from './VenueDetailsMain';
import VenueGallery from './VenueGallery';
import { useIsVenueOwner } from './useIsVenueOwner';
import OwnerActions from './OwnerActions';
import BookingPanel from '@/components/bookings/BookingPanel.tsx';

export default function VenueDetails({ venue }: { venue: Venue }) {
  const isOwner = useIsVenueOwner(venue);

  console.log(venue);
  return (
    <section>
      {isOwner && <OwnerActions venueId={venue.id} />}
      <VenueGallery media={venue.media} name={venue.name} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 align-center">
        <VenueDetailsMain venue={venue} />
        <BookingPanel venue={venue} />
      </div>
    </section>
  );
}
