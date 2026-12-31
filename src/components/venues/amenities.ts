import { Wifi, CircleLetterP, Utensils, PawPrint } from 'lucide-react';

export const amenities = [
  {
    key: 'wifi',
    icon: Wifi,
    label: 'Wifi',
  },
  {
    key: 'parking',
    icon: CircleLetterP,
    label: 'Parking',
  },
  {
    key: 'breakfast',
    icon: Utensils,
    label: 'Breakfast',
  },
  {
    key: 'pets',
    icon: PawPrint,
    label: 'Pets allowed',
  },
] as const;
