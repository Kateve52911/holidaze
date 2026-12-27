import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Venue } from '@/types/venue';
import { Link } from '@tanstack/react-router';

import placeholderImage from '@/assets/images/image_placeholder.png';
import { MapPin, Star, UsersRound } from 'lucide-react';

interface VenueCardProps {
  venue: Venue;
}

export default function VenueCard({ venue }: VenueCardProps) {
  const image = {
    url: venue.media[0]?.url ?? placeholderImage,
    alt: venue.media[0]?.alt || venue.name,
  };

  return (
    <Card className="relative h-full shadow-card ">
      <Link
        to="/venues/$venueId"
        params={{ venueId: venue.id }}
        className="w-full"
      >
        <CardHeader>
          <div className="overflow-hidden rounded-lg w-full aspect-square ">
            <img
              src={image.url}
              alt={image.alt}
              className="w-full h-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105 motion-safe:group-focus-within:scale-105"
            />
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-2 pt-2 w-full">
          <CardTitle>{venue.name}</CardTitle>
          <CardDescription className="flex flex-col gap-2 items-start">
            <p className="flex gap-2 items-center">
              <MapPin />
              {venue.location.city}
            </p>
            <div className="flex gap-4 items-center">
              <p className="flex gap-2 items-center">
                <UsersRound /> {venue.maxGuests} Guests
              </p>
              <p className="flex gap-2 items-center">
                <Star />
                {venue.rating}
              </p>
            </div>
          </CardDescription>
        </CardContent>
        <CardFooter className="py-3 items-start">
          <p>
            <span className="font-bold text-xl">{venue.price}kr </span>/ night
          </p>
        </CardFooter>
      </Link>
    </Card>
  );
}
