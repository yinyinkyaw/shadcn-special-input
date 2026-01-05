"use client";

import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { CalendarIcon } from "lucide-react";
import { MaskInput } from "@/components/ui/mask-input";
import type { InputMask } from "imask";
import type { FactoryStaticOpts } from "imask";
import { format as formatDate } from "date-fns";

type DateInputProps = Omit<
  React.ComponentProps<typeof MaskInput>,
  "onChange" | "inputRef"
> & {
  onChange?: (value: string) => void;
  inputRef?: React.Ref<HTMLInputElement>;
  maskOptions?: FactoryStaticOpts;
  dateFnsFormatPattern?: string;
};

export default function DateInput({
  onChange,
  inputRef,
  maskOptions,
  dateFnsFormatPattern = "dd/MM/yyyy",
  ...rest
}: DateInputProps) {
  const [date, setDate] = useState<Date | undefined>();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex gap-2">
      <MaskInput
        mask={Date}
        {...maskOptions}
        {...rest}
        inputRef={inputRef}
        placeholder={rest.placeholder ?? "DD.MM.YYYY"}
        onAccept={(value: string, mask: InputMask<any>) => {
          onChange?.(value);
          setDate(new Date(mask.typedValue));
          setOpen(false);
        }}
      />

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id="date-picker"
            variant="ghost"
            size="icon"
            className="absolute top-1/2 right-2 size-6 -translate-y-1/2"
          >
            <CalendarIcon className="size-3.5" />
            <span className="sr-only">Select date</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto overflow-hidden p-0" align="end">
          <Calendar
            mode="single"
            selected={date}
            captionLayout="dropdown"
            month={date}
            onMonthChange={setDate}
            onSelect={(selectedDate) => {
              setDate(selectedDate);
              if (selectedDate) {
                onChange?.(formatDate(selectedDate, dateFnsFormatPattern));
              }
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
