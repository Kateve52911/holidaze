import { useAuth } from '@/auth/useAuth';
import VenueForm from '@/components/forms/VenueForm';
import { emptyVenueValues, type VenueFormData } from '@/schemas/venue.schema';
import { createVenue } from '@/services/api/venues/createVenue';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createFileRoute, Navigate, useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';

export const Route = createFileRoute('/venues/new')({
  component: NewVenuePage,
  head: () => ({
    meta: [
      {
        name: 'description',
        content: 'Create a new venue for people to have their holiday at!',
      },
      { title: `Holidaze | Create a new venue` },
    ],
  }),
});

function NewVenuePage() {
  const { isLoggedIn, isVenueManager } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createVenue,
    onSuccess: (venue) => {
      toast.success(`${venue.name} created successfully!`);
      void queryClient.invalidateQueries({ queryKey: ['venues'] });
      void navigate({ params: { venueId: venue.id }, to: '/venues/$venueId' });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  if (!isLoggedIn) return <Navigate to="/login" />;
  if (!isVenueManager) return <Navigate to="/venues" />;

  function onFormSubmit(data: VenueFormData) {
    mutation.mutate(data);
  }

  return (
    <section className="flex flex-col items-center">
      <h1 className="text-primary">List your venue</h1>
      <VenueForm
        defaultValues={emptyVenueValues}
        onSubmit={onFormSubmit}
        isSubmitting={mutation.isPending}
        submitLabel={mutation.isPending ? 'Creating venue…' : 'Create venue'}
      />
    </section>
  );
}
