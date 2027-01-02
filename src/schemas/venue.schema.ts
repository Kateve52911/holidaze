import { z } from 'zod';

export const venueSchema = z.object({
  name: z.string().min(1, 'Name of venue is required'),
  description: z.string().min(1, 'Description of venue is required'),
  maxGuests: z
    .number({ error: 'Enter the max number of guests' })
    .min(1, 'At least 1 guest is required')
    .max(100, 'Max guests for a venue is 100'),
  price: z
    .number({ error: 'Enter a price per night' })
    .min(1, 'Price must be at least 1kr per night'),
  media: z
    .array(
      z.object({
        url: z.url('Enter a valid image URL'),
        alt: z.string().min(1, 'Describe the image for screen readers'),
      }),
    )
    .min(1, 'Add at least one image'),
  meta: z.object({
    wifi: z.boolean(),
    parking: z.boolean(),
    breakfast: z.boolean(),
    pets: z.boolean(),
  }),
  location: z.object({
    address: z.string(),
    city: z.string(),
    zip: z.string(),
    country: z.string(),
    continent: z.string(),
  }),
});

export type VenueFormData = z.infer<typeof venueSchema>;

export const emptyVenueValues: VenueFormData = {
  name: '',
  description: '',
  maxGuests: 1,
  price: NaN,
  media: [
    {
      url: '',
      alt: '',
    },
  ],
  meta: { wifi: false, parking: false, breakfast: false, pets: false },
  location: { address: '', city: '', zip: '', country: '', continent: '' },
};
