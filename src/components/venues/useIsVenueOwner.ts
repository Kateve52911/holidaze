import { useAuth } from '@/auth/useAuth';
import type { Venue } from '@/types/venue';

export const useIsVenueOwner = (venue: Venue): boolean => {
  const { user } = useAuth();
  if (!user) return false;

  return user.name === venue.owner?.name;
};
