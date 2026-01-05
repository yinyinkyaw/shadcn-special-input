"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { IMask } from "react-imask";
import { format as formatDate } from "date-fns";
import DateInput from "./ui/date-input";

const formSchema = z.object({
  date: z.string(),
});

export function DateInputForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      date: "",
    },
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    console.log(data);
  };

  const maskOptions = {
    pattern: "m{.}`d{.}`Y",
    blocks: {
      Y: {
        mask: IMask.MaskedRange,
        from: 1800,
        to: 2999,
      },
      m: {
        mask: IMask.MaskedRange,
        from: 1,
        to: 12,
      },
      d: {
        mask: IMask.MaskedRange,
        from: 1,
        to: 31,
      },
    },
    format: (value: Date) => formatDate(value, "MM.dd.yyyy"),
    parse: (str: string) => new Date(str),
  };

  return (
    <Form {...form}>
      <form
        className="flex flex-col gap-2"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <FormField
          control={form.control}
          name="date"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Date</FormLabel>
              <FormControl>
                <DateInput
                  placeholder="MM.DD.YYYY"
                  inputRef={field.ref}
                  maskOptions={maskOptions}
                  dateFnsFormatPattern="MM.dd.yyyy"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {form.formState.errors.root && (
          <FormMessage>{form.formState.errors.root.message}</FormMessage>
        )}
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
}
