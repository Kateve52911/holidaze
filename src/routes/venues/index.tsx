import { createFileRoute } from '@tanstack/react-router';
import VenueGrid from '@/components/venues/VenueGrid.tsx';

export const Route = createFileRoute('/venues/')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <VenueGrid />
    </div>
  );
}
