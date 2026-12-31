import { Spinner } from '@/components/ui/spinner';
import { fetchVenueById } from '@/services/api/venues/fetchVenueById';
import { useQuery } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';
import ErrorMessage from '@/components/feedback/ErrorMessage';
import { queryOptions } from '@tanstack/react-query';
import VenueDetails from '@/components/venues/VenueDetails.tsx';

function venueQuery(venueId: string) {
  return queryOptions({
    queryKey: ['venueId', venueId],
    queryFn: () => fetchVenueById(venueId),
  });
}

export const Route = createFileRoute('/venues/$venueId/')({
  component: RouteComponent,
  loader: ({ context, params }) =>
    context.queryClient.query({
      ...venueQuery(params.venueId),
      staleTime: 'static',
    }),
  head: ({ loaderData }) => ({
    meta: [
      {
        name: 'description',
        content: loaderData
          ? `${loaderData.description} Checkout ${loaderData.name} at Holidaze.`
          : 'View this venue at Holidaze.',
      },
      { title: `Holidaze | ${loaderData?.name || 'Venue'}` },
    ],
  }),
  errorComponent: ({ error }) => <ErrorMessage error={error} />,
});

function RouteComponent() {
  const { venueId } = Route.useParams();

  const { data, isLoading, error } = useQuery(venueQuery(venueId));

  if (isLoading) {
    return <Spinner />;
  }

  if (error) {
    return <ErrorMessage error={error} />;
  }

  if (!data) {
    return <p className="text-center text-2xl">No data available</p>;
  }

  console.log(data);
  return (
    <section>
      <VenueDetails venue={data} />
    </section>
  );
}
