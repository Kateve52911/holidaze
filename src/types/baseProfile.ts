import type { Media } from '@/types/media.ts';

export interface BaseProfile {
  name: string;
  email: string;
  bio: string | null;
  banner: Media;
  avatar: Media;
}
