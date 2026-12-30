import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function SkeletonVenueCard() {
  return (
    <Card className="h-full bg-white">
      <CardHeader className="w-full rounded-lg">
        <Skeleton className="aspect-square w-full " />
      </CardHeader>
      <CardContent className="flex flex-col gap-2 pt-2 w-full">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-4 w-1/3" />
      </CardContent>
    </Card>
  );
}
