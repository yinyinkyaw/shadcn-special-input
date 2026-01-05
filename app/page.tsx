import DateInput from "@/components/ui/date-input";
import { DateInputForm } from "@/components/dateinput-form";

export default function Home() {
  return (
    <div className="flex flex-col gap-4 max-w-md mx-auto p-20">
      <DateInput />
      <DateInputForm />
    </div>
  );
}
