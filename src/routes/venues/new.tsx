import VenueForm from '@/components/forms/VenueForm';
import { emptyVenueValues } from '@/schemas/venue.schema';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/venues/new')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <section className="flex flex-col items-center">
      <h1 className="text-primary">List you venue</h1>
      <VenueForm
        defaultValues={emptyVenueValues}
        onSubmit={(data) => console.log(data)}
        isSubmitting={false}
        submitLabel="Create venue"
      />
    </section>
  );
}
