import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import type { Media } from '@/types/media';
import placeholderImage from '@/assets/images/image_placeholder.png';

interface VenueGalleryProps {
  media: Media[];
  name: string;
}

export default function VenueGallery({ media, name }: VenueGalleryProps) {
  if (media.length === 0) {
    return (
      <div className="rounded-lg aspect-video overflow-hidden max-w-4xl mx-auto">
        <img
          className="w-full h-full object-cover"
          src={placeholderImage}
          alt={name}
        />
      </div>
    );
  }
  if (media.length === 1) {
    return (
      <div className="rounded-lg aspect-video overflow-hidden max-w-4xl mx-auto">
        <img
          className="w-full h-full object-cover"
          src={media[0].url}
          alt={media[0].alt || name}
        />
      </div>
    );
  }

  return (
    <Carousel className="w-full max-w-4xl mx-auto ">
      <CarouselContent>
        {media.map((image, index) => (
          <CarouselItem key={index}>
            <div className="rounded-lg aspect-video overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src={image.alt || image.url}
                alt={`${name}, image ${index + 1} of ${media.length}`}
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
