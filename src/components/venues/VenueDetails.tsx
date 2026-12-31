import type { Venue } from '@/types/venue';
import VenueDetailsMain from './VenueDetailsMain';
import VenueGallery from './VenueGallery';

export default function VenueDetails({ venue }: { venue: Venue }) {
  console.log(venue);
  return (
    <section>
      <VenueGallery media={venue.media} name={venue.name} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
        <VenueDetailsMain venue={venue} />
      </div>
    </section>
  );
}
