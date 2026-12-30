import type { DateRange } from 'react-day-picker';

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { CalendarRange } from 'lucide-react';

interface DateRangePickerProps {
  value: DateRange | undefined;
  onChange: (dateRange: DateRange | undefined) => void;
  disabledDates?: DateRange[];
  id?: string;
  placeholder?: string;
}

export default function DateRangePicker({
  value,
  onChange,
  disabledDates,
  id,
  placeholder = 'Add dates',
}: DateRangePickerProps) {
  const formatDate = (date: Date) =>
    date.toLocaleDateString('en-GB', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });

  function getLabel() {
    if (!value?.from) return placeholder;
    if (!value.to) return formatDate(value.from);
    return `${formatDate(value.from)} – ${formatDate(value.to)}`;
  }

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            className="h-12 w-full rounded-md bg-white justify-start font-normal text-muted-foreground hover:bg-white"
            id={id}
          >
            <CalendarRange />
            {getLabel()}
          </Button>
        }
      />
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="range"
          defaultMonth={value?.from}
          selected={value}
          onSelect={onChange}
          disabled={[{ before: new Date() }, ...(disabledDates ?? [])]}
          numberOfMonths={2}
          className="rounded-md border-0"
        />
      </PopoverContent>
    </Popover>
  );
}
