import type { Venue } from '@/types/venue';
import VenueDetailsMain from './VenueDetailsMain';

export default function VenueDetails({ venue }: { venue: Venue }) {
  console.log(venue);
  return (
    <section>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
        <VenueDetailsMain venue={venue} />
      </div>
    </section>
  );
}
