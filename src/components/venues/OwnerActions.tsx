import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Link, useNavigate } from '@tanstack/react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteVenue } from '@/services/api/venues/deleteVenue';
import { toast } from 'sonner';

interface OwnerActionProps {
  venueId: string;
}

export default function OwnerActions({ venueId }: OwnerActionProps) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: () => deleteVenue(venueId),
    onSuccess: () => {
      toast.success(`Venue was deleted!`);
      void queryClient.invalidateQueries({ queryKey: ['venues'] });
      void navigate({ to: '/profile' });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return (
    <div className="flex flex-col lg:flex-row w-full lg:justify-end gap-4">
      <Button
        variant="default"
        render={<Link params={{ venueId }} to="/venues/$venueId/edit" />}
      >
        Edit
      </Button>
      <AlertDialog>
        <AlertDialogTrigger
          render={<Button variant="secondary">Delete</Button>}
        />
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete venue?</AlertDialogTitle>
            <AlertDialogDescription>
              Please confirm you want to delete your venue from Holidaze. This
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
            <Button
              variant="destructive"
              disabled={mutation.isPending}
              onClick={() => mutation.mutate()}
            >
              {mutation.isPending ? 'Deleting...' : 'Delete'}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
