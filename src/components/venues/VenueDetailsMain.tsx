import type { Venue } from '@/types/venue';
import { MapPin, Star, UsersRound } from 'lucide-react';
import { amenities } from './amenities';

export default function VenueDetailsMain({ venue }: { venue: Venue }) {
  const filteredAmenities = amenities.filter(
    (amenity) => venue.meta[amenity.key],
  );

  return (
    <div className="col grid grid-cols-1 gap-y-10">
      <div className="flex flex-col text-primary justify-start gap-2">
        <h1>{venue.name}</h1>
        <p className="flex gap-2 items-center">
          <MapPin />
          {venue.location.city || venue.location.country}
        </p>
        <div className="flex flex-col gap-2 items-start">
          <p className="flex gap-2 items-center">
            <UsersRound /> Max guests: {venue.maxGuests}
          </p>
          <p className="flex gap-2 items-center">
            <span className="font-bold text-secondary-foreground">
              Rating:{' '}
            </span>
            <Star />
            {venue.rating}
          </p>
        </div>
        <p>
          <span className="font-bold text-xl text-secondary-foreground">
            {venue.price}kr{' '}
          </span>
          / night
        </p>
      </div>
      <div className="flex flex-col text-primary justify-start gap-2">
        <h2>Venue description</h2>
        <p>{venue.description}</p>
      </div>
      <div className="flex flex-col text-primary justify-start gap-2">
        <h3>What´s included:</h3>
        <ul className="flex flex-col gap-2">
          {filteredAmenities.map((amenity) => {
            const Icon = amenity.icon;
            return (
              <li
                key={amenity.key}
                className="flex gap-2 text-secondary-foreground items-center"
              >
                <Icon className="size-4" aria-hidden="true" />
                {amenity.label}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
